import React, { useCallback, useEffect, useState } from 'react';
import {
    View,
    Text,
    ActivityIndicator,
    FlatList,
    StatusBar,
    Alert,
    Modal, TextInput, TouchableOpacity
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useAuth } from '../../context/AuthContext';
import styles from './styles';
import AppSafeArea from '../../components/AppSafeArea';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { formatDateTime } from '../../utils/dateUtils';
import AppHeader from '../../components/AppHeader';
import {
    getCalendarEvents,
    createCalendarEvent,
    deleteCalendarEvent,
} from '../../api/services';
import { StringConstants } from '../../constants/StringConstants';
interface EventItem {
    id: string;
    summary: string;
    start?: { dateTime?: string; date?: string };
}

const CalendarScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { accessToken } = useAuth();
    const [events, setEvents] = useState<EventItem[]>([]);
    const [markedDates, setMarkedDates] = useState<any>({});
    const [loading, setLoading] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [title, setTitle] = useState('');
    const [selectedTime, setSelectedTime] = useState<Date | null>(null);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [currentMonth, setCurrentMonth] = useState(new Date());

    useFocusEffect(
        useCallback(() => {
            fetchEvents();
        }, [])
    );

    useEffect(() => {
        fetchEvents();
    }, []);

    useEffect(() => {
        if (route.params?.editEvent) {
            const event = route.params.editEvent;

            // setEditingEvent(event);
            setTitle(event.summary || '');

            if (event.start?.dateTime) {
                const d = new Date(event.start.dateTime);
                setSelectedDate(d);
                setSelectedTime(d);
            }

            setModalVisible(true);
        }
    }, [route.params]);

    const fetchEvents = async (date = currentMonth) => {
        if (!accessToken) return;

        try {
            setLoading(true);

            const params = {
                timeMin: new Date(
                    date.getFullYear(),
                    date.getMonth(),
                    1
                ).toISOString(),

                timeMax: new Date(
                    date.getFullYear(),
                    date.getMonth() + 1,
                    0
                ).toISOString(),

                singleEvents: true,
                orderBy: 'startTime',
            };

            const items = await getCalendarEvents(accessToken, params);

            setEvents(items || []);

            // Mark dates
            const marks: any = {};

            items.forEach((event: EventItem) => {
                const date =
                    event.start?.dateTime?.split('T')[0] || event.start?.date;

                if (date) {
                    marks[date] = { marked: true, dotColor: '#4285F4' };
                }
            });

            setMarkedDates(marks);
        } catch (error) {
            console.log(error);
            Alert.alert(StringConstants.ERROR, StringConstants.FAIL_LOAD_EVENTS);
        } finally {
            setLoading(false);
        }
    };

    const filteredEvents = events.filter((event) => {
        const eventDate =
            event.start?.dateTime?.split('T')[0] || event.start?.date;

        if (!selectedDate) return false;

        const selected = selectedDate.toISOString().split('T')[0];

        return eventDate === selected;
    });

    const createEvent = async () => {
        if (!selectedDate || !selectedTime) {
            Alert.alert(StringConstants.ERROR, StringConstants.DATE_TIME_ERROR);
            return;
        }

        const combined = new Date(selectedDate);
        combined.setHours(selectedTime.getHours());
        combined.setMinutes(selectedTime.getMinutes());

        try {
            const startDateTime = combined.toISOString();

            const event = {
                summary: title,
                start: {
                    dateTime: startDateTime,
                    timeZone: 'Asia/Kolkata',
                },
                end: {
                    dateTime: startDateTime,
                    timeZone: 'Asia/Kolkata',
                },
            };


            await createCalendarEvent(accessToken!, event);

            Alert.alert(StringConstants.SUCCESS, StringConstants.EVENT_SUCCESS);

            setModalVisible(false);
            setTitle('');

            fetchEvents(); // refresh list
        } catch (error) {
            console.log(error);
            Alert.alert(StringConstants.ERROR, StringConstants.FAIL_CREATE_EVENT);
        }
    };

    const confirmDelete = (eventId: string) => {
        Alert.alert(
            StringConstants.DELETE_EVENT,
            StringConstants.DELETE_EVENT_CONFIRMATION,
            [
                { text: StringConstants.CANCEL, style: 'cancel' },
                {
                    text: StringConstants.DELETE,
                    style: 'destructive',
                    onPress: () => deleteEvent(eventId),
                },
            ]
        );
    };

    const deleteEvent = async (eventId: string) => {
        if (!accessToken) return;

        try {
            await deleteCalendarEvent(accessToken, eventId);

            Alert.alert(StringConstants.DELETED, StringConstants.EVENT_REMOVED);

            fetchEvents(); // refresh list
        } catch (error) {
            console.log(error);
            Alert.alert(StringConstants.ERROR, StringConstants.FAIL_DELETE_EVENT);
        }
    };

    const onDateChange = (event: any, date?: Date) => {
        setShowDatePicker(false);

        if (date) {
            setSelectedDate(new Date(date)); // 👈 force Date
        }
    };

    const onTimeChange = (event: any, time?: Date) => {
        setShowTimePicker(false);
        if (time) setSelectedTime(new Date(time));
    };

    return (
        <AppSafeArea>
            <AppHeader title={StringConstants.CALENDAR} showBack />
            <View style={styles.container}>
                <StatusBar barStyle="dark-content" />

                {/* Calendar */}
                <Calendar
                    markedDates={{
                        ...markedDates,
                        ...(selectedDate && {
                            [selectedDate.toISOString().split('T')[0]]: {
                                selected: true,
                                selectedColor: '#4285F4',
                            },
                        }),
                    }}
                    onMonthChange={(month) => {
                        const newDate = new Date(month.year, month.month - 1);
                        setCurrentMonth(newDate);
                        fetchEvents(newDate);
                    }}
                    enableSwipeMonths={true}
                    hideArrows={false}
                    renderArrow={(direction) => (
                        <Text style={{ fontSize: 18 }}>
                            {direction === 'left' ? '◀' : '▶'}
                        </Text>
                    )}
                    onDayPress={(day) => setSelectedDate(new Date(day.dateString))}
                />

                {/* States */}
                {loading && <ActivityIndicator style={{ marginTop: 20 }} />}

                {!loading && filteredEvents.length === 0 && selectedDate !== null && (
                    <Text style={styles.empty}>{StringConstants.NO_EVENTS}</Text>
                )}

                <TouchableOpacity
                    style={styles.createButton}
                    onPress={() => setModalVisible(true)}
                >
                    <Text style={styles.createText}>{StringConstants.CREATE_EVENT}</Text>
                </TouchableOpacity>

                {/* Event List */}
                <FlatList
                    data={filteredEvents}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ padding: 16 }}
                    renderItem={({ item }) => {
                        const dt = formatDateTime(item.start?.dateTime);

                        return (
                            <TouchableOpacity
                                onPress={() => navigation.navigate('EventDetail', { event: item })}
                            >
                                <View style={styles.eventCard}>
                                    <View style={styles.row}>

                                        {/* LEFT SIDE */}
                                        <View style={{ flex: 1 }}>
                                            <Text style={styles.eventTitle}>
                                                {item.summary || StringConstants.NO_TITLE}
                                            </Text>

                                            {dt && (
                                                <>
                                                    <Text style={styles.eventTime}>
                                                        📅 {dt.date}
                                                    </Text>

                                                    <Text style={styles.eventTime}>
                                                        ⏰ {dt.time}
                                                    </Text>
                                                </>
                                            )}
                                        </View>

                                        {/* DELETE BUTTON */}
                                        <TouchableOpacity
                                            style={styles.deleteBtn}
                                            onPress={() => confirmDelete(item.id)}
                                        >
                                            <Text style={styles.deleteText}>{StringConstants.DELETE}</Text>
                                        </TouchableOpacity>

                                    </View>
                                </View>
                            </TouchableOpacity>
                        );
                    }}
                />

                {showDatePicker && (
                    <DateTimePicker
                        //@ts-ignore
                        value={selectedDate || new Date()}
                        mode="date"
                        display="default"
                        onChange={onDateChange}
                    />
                )}

                {showTimePicker && (
                    <DateTimePicker
                        value={selectedTime || new Date()}
                        mode="time"
                        display="default"
                        onChange={onTimeChange}
                    />
                )}

                <Modal visible={modalVisible} transparent animationType="slide">
                    <View style={styles.modalContainer}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>Create Event</Text>

                            <TextInput
                                placeholder={StringConstants.TITLE}
                                placeholderTextColor={'gray'}
                                style={styles.input}
                                value={title}
                                onChangeText={setTitle}
                            />

                            <TouchableOpacity
                                style={styles.input}
                                onPress={() => setShowDatePicker(true)}
                            >
                                <Text>
                                    {selectedDate
                                        //@ts-ignore
                                        ? selectedDate.toDateString()
                                        : StringConstants.SELECT_DATE}
                                </Text>
                            </TouchableOpacity>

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

                            <TouchableOpacity style={styles.saveBtn} onPress={createEvent}>
                                <Text style={styles.saveText}>{StringConstants.SAVE}</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.cancelBtn}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.cancelText}>{StringConstants.CANCEL}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            </View>
        </AppSafeArea>
    );
};

export default CalendarScreen;