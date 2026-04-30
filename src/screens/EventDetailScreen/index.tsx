import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    Alert,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import styles from './styles';
import { useAuth } from '../../context/AuthContext';
import AppSafeArea from '../../components/AppSafeArea';
import AppHeader from '../../components/AppHeader';
import { updateCalendarEvent } from '../../api/services';
import { StringConstants } from '../../constants/StringConstants';

const EventDetail = () => {
    const route = useRoute<any>();
    const navigation = useNavigation<any>();
    const { accessToken } = useAuth();

    // ✅ IMPORTANT: keep local state (NOT only route.params)
    const routeEvent = route.params?.event;

    const [event, setEvent] = useState(routeEvent);

    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(routeEvent?.summary || '');

    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<Date | null>(null);

    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    // ✅ Initialize date/time once
    useEffect(() => {
        if (routeEvent?.start?.dateTime) {
            const d = new Date(routeEvent.start.dateTime);
            setSelectedDate(d);
            setSelectedTime(d);
        }
    }, []);

    // 🧠 Update event API
    const updateEvent = async () => {
        if (!selectedDate || !selectedTime) {
            Alert.alert(StringConstants.ERROR, StringConstants.DATE_TIME_ERROR);
            return;
        }

        const combined = new Date(selectedDate);
        combined.setHours(selectedTime.getHours());
        combined.setMinutes(selectedTime.getMinutes());

        try {
            const updatedEvent = {
            summary: title,
            start: {
                dateTime: combined.toISOString(),
                timeZone: 'Asia/Kolkata',
            },
            end: {
                dateTime: combined.toISOString(),
                timeZone: 'Asia/Kolkata',
            },
        };

        // ✅ REPLACED AXIOS HERE
        const updated = await updateCalendarEvent(
            accessToken!,
            event.id,
            updatedEvent
        );
            // ✅ FIX: update local UI instantly
            setEvent(updated);

            setTitle(updated.summary);
            setIsEditing(false);

            Alert.alert(StringConstants.SUCCESS, StringConstants.EVENT_UPDATED);
        } catch (error) {
            console.log(error);
            Alert.alert(StringConstants.ERROR, StringConstants.FAIL_UPDATE_EVENT);
        }
    };

    return (
        <AppSafeArea>
            <AppHeader title={StringConstants.EVENT_DETAIL} showBack />
            <View style={styles.container}>
                {/* ================= VIEW MODE ================= */}
                {!isEditing ? (
                    <>
                        <Text style={styles.title}>
                            {event?.summary || StringConstants.NO_TITLE}
                        </Text>

                        <Text style={styles.dateText}>
                            {event?.start?.dateTime
                                ? new Date(event.start.dateTime).toLocaleString()
                                : event?.start?.date}
                        </Text>

                        <TouchableOpacity
                            style={[styles.button, styles.editButton]}
                            onPress={() => setIsEditing(true)}
                        >
                            <Text style={styles.buttonText}>{StringConstants.EDIT_EVENT}</Text>
                        </TouchableOpacity>
                    </>
                ) : (
                    /* ================= EDIT MODE ================= */
                    <>
                        <TextInput
                            style={styles.input}
                            value={title}
                            onChangeText={setTitle}
                            placeholder={StringConstants.EVENT_TITLE}
                            placeholderTextColor="gray"
                        />

                        {/* Date */}
                        <TouchableOpacity
                            style={styles.input}
                            onPress={() => setShowDatePicker(true)}
                        >
                            <Text>
                                {selectedDate
                                    ? selectedDate.toDateString()
                                    : StringConstants.SELECT_DATE}
                            </Text>
                        </TouchableOpacity>

                        {/* Time */}
                        <TouchableOpacity
                            style={styles.input}
                            onPress={() => setShowTimePicker(true)}
                        >
                            <Text>
                                {selectedTime
                                    ? selectedTime.toLocaleTimeString()
                                    : StringConstants.SELECT_TIME}
                            </Text>
                        </TouchableOpacity>

                        {/* Update */}
                        <TouchableOpacity
                            style={[styles.button, styles.updateButton]}
                            onPress={updateEvent}
                        >
                            <Text style={styles.buttonText}>{StringConstants.UPDATE_EVENT}</Text>
                        </TouchableOpacity>

                        {/* Cancel */}
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => setIsEditing(false)}
                        >
                            <Text style={styles.cancelText}>{StringConstants.CANCEL}</Text>
                        </TouchableOpacity>
                    </>
                )}

                {/* ================= DATE PICKER ================= */}
                {showDatePicker && (
                    <DateTimePicker
                        value={selectedDate || new Date()}
                        mode="date"
                        display="default"
                        onChange={(e, date) => {
                            setShowDatePicker(false);
                            if (date) setSelectedDate(new Date(date));
                        }}
                    />
                )}

                {/* ================= TIME PICKER ================= */}
                {showTimePicker && (
                    <DateTimePicker
                        value={selectedTime || new Date()}
                        mode="time"
                        display="default"
                        onChange={(e, time) => {
                            setShowTimePicker(false);
                            if (time) setSelectedTime(new Date(time));
                        }}
                    />
                )}

            </View>
        </AppSafeArea>
    );
};

export default EventDetail;