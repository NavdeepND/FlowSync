import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
    Linking,
    TextInput,
    Platform,
    PermissionsAndroid,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import {
    getDriveFiles,
    uploadDriveFile,
    renameDriveFile,
    deleteDriveFile,
} from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import AppSafeArea from '../../components/AppSafeArea';
import AppHeader from '../../components/AppHeader';
import styles from './styles';
import { StringConstants } from '../../constants/StringConstants';

const DriveScreen = () => {
    const { accessToken } = useAuth();
    const [files, setFiles] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [currentFolderId, setCurrentFolderId] = useState('root');
    const [folderStack, setFolderStack] = useState<string[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [renameText, setRenameText] = useState('');

    useEffect(() => {
        fetchFiles('root');
    }, []);

    const requestGalleryPermission = async () => {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
                );

                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                return false;
            }
        }

        return true; // iOS auto-handled
    };

    // 📂 FETCH FILES
    const fetchFiles = async (folderId = 'root') => {
        if (!accessToken) return;

        try {
            setLoading(true);

            const data = await getDriveFiles(accessToken, folderId);

            setFiles(data);
            setCurrentFolderId(folderId);
        } catch (err) {
            Alert.alert(StringConstants.ERROR, StringConstants.FAIL_FETCH_FILES);
        } finally {
            setLoading(false);
        }
    };

    // 📁 OPEN FOLDER
    const openFolder = (folderId: string) => {
        setFolderStack(prev => [...prev, currentFolderId]);
        fetchFiles(folderId);
    };

    // 🔙 BACK
    const goBackFolder = () => {
        if (folderStack.length === 0) return;
        const prev = folderStack[folderStack.length - 1];
        setFolderStack(stack => stack.slice(0, -1));
        fetchFiles(prev);
    };

    // 📤 UPLOAD
    const uploadFile = async () => {
        const hasPermission = await requestGalleryPermission();

        if (!hasPermission) {
            Alert.alert(StringConstants.PERMISSION_REQUIRED, StringConstants.GALLERY_PERMISSION_REQUIRED);
            return;
        }
        try {
            const result = await launchImageLibrary({
                mediaType: 'mixed',
            });

            if (result.didCancel) return;

            const asset = result.assets?.[0];
            if (!asset) return;

            // ✅ VALIDATION (important)
            if (!asset.uri || !asset.type) {
                Alert.alert(StringConstants.ERROR, StringConstants.INVALID_FILE);
                return;
            }

            const formData = new FormData();

            // ✅ metadata MUST be JSON string with correct content-type
            formData.append('metadata', {
                string: JSON.stringify({
                    name: asset.fileName || 'upload.jpg',
                    parents: [currentFolderId],
                }),
                type: 'application/json',
            } as any);

            // ✅ file
            formData.append('file', {
                uri: asset.uri,
                type: asset.type,
                name: asset.fileName || 'upload.jpg',
            } as any);
            const res = await uploadDriveFile(accessToken!, formData);
            Alert.alert(StringConstants.SUCCESS, StringConstants.FILE_UPLOAD);
            fetchFiles(currentFolderId);
        } catch (err: any) {
            Alert.alert(
                StringConstants.ERROR,
                err?.response?.data?.error?.message || StringConstants.UPLOAD_FAILED
            );
        }
    };

    // ✏️ RENAME
    const renameFile = async (fileId: string) => {
        if (!renameText) return;

        try {
            await renameDriveFile(accessToken!, fileId, renameText);

            setRenameText('');
            fetchFiles(currentFolderId);
        } catch (err) {
            Alert.alert(StringConstants.ERROR, StringConstants.RENAME_FAILED);
        }
    };

    // 🗑 DELETE
    const deleteFile = async (fileId: string) => {
        try {
            await deleteDriveFile(accessToken!, fileId);

            fetchFiles(currentFolderId);
        } catch (err) {
            Alert.alert(StringConstants.ERROR, StringConstants.DELETE_FAILED);
        }
    };

    // 👁 OPEN FILE
    const openFile = (url: string) => {
        Linking.openURL(url);
    };

    return (
        <AppSafeArea>
            <AppHeader title={StringConstants.DRIVE} showBack />

            <View style={styles.container}>
                {/* Back inside folders */}
                {folderStack.length > 0 && (
                    <TouchableOpacity onPress={goBackFolder}>
                        <Text style={styles.back}>{StringConstants.BACK}</Text>
                    </TouchableOpacity>
                )}

                {loading && <ActivityIndicator />}

                {!loading && files.length === 0 && (
                    <Text style={styles.empty}>{StringConstants.NO_FILES_FOUND}</Text>
                )}

                <FlatList
                    data={files}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => {
                        const isFolder =
                            item.mimeType === 'application/vnd.google-apps.folder';

                        const isEditing = editingId === item.id;

                        return (
                            <View style={styles.fileCard}>

                                {/* FILE / FOLDER CLICK */}
                                <TouchableOpacity
                                    onPress={() =>
                                        isFolder
                                            ? openFolder(item.id)
                                            : openFile(item.webViewLink)
                                    }
                                >
                                    <Text style={styles.fileName}>
                                        {isFolder ? '📁' : '📄'} {item.name}
                                    </Text>
                                </TouchableOpacity>

                                {/* RENAME MODE */}
                                {isEditing ? (
                                    <View style={styles.actions}>
                                        <TextInput
                                            style={styles.input}
                                            value={renameText}
                                            onChangeText={setRenameText}
                                            placeholder={StringConstants.ENTER_NEW_NAME}
                                        />

                                        <TouchableOpacity
                                            onPress={() => {
                                                renameFile(item.id);
                                                setEditingId(null);
                                            }}
                                        >
                                            <Text>✅</Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity onPress={() => setEditingId(null)}>
                                            <Text>❌</Text>
                                        </TouchableOpacity>
                                    </View>
                                ) : (
                                    <View style={styles.actions}>
                                        <TouchableOpacity
                                            onPress={() => {
                                                setEditingId(item.id);
                                                setRenameText(item.name);
                                            }}
                                        >
                                            <Text>✏️</Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity onPress={() => deleteFile(item.id)}>
                                            <Text>🗑</Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            </View>
                        );
                    }}
                />

                {/* Upload */}
                <TouchableOpacity style={styles.uploadBtn} onPress={uploadFile}>
                    <Text style={styles.uploadText}>{StringConstants.UPLOAD}</Text>
                </TouchableOpacity>
            </View>
        </AppSafeArea>
    );
};

export default DriveScreen;