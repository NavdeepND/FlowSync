import { createAxiosInstance } from './axiosInstance';

// 📂 DRIVE APIs
export const getDriveFiles = async (token: string, folderId: string) => {
  const api = createAxiosInstance(token);

  const query = encodeURIComponent(`'${folderId}' in parents`);

  const res = await api.get(
    `/drive/v3/files?q=${query}&fields=files(id,name,mimeType,webViewLink)`
  );

  return res.data.files;
};

export const uploadDriveFile = async (
  token: string,
  formData: FormData
) => {
  const api = createAxiosInstance(token);

  const res = await api.post(
    `/upload/drive/v3/files?uploadType=multipart`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );

  return res.data;
};

export const renameDriveFile = async (
  token: string,
  fileId: string,
  name: string
) => {
  const api = createAxiosInstance(token);

  await api.patch(`/drive/v3/files/${fileId}`, { name });
};

export const deleteDriveFile = async (
  token: string,
  fileId: string
) => {
  const api = createAxiosInstance(token);

  await api.delete(`/drive/v3/files/${fileId}`);
};

// 📅 CALENDAR APIs

export const getCalendarEvents = async (
  token: string,
  params?: any
) => {
  const api = createAxiosInstance(token);

  const res = await api.get(
    '/calendar/v3/calendars/primary/events',
    {
      params, // ✅ pass params dynamically
    }
  );

  return res.data.items;
};

export const createCalendarEvent = async (
  token: string,
  event: any
) => {
  const api = createAxiosInstance(token);

  await api.post(
    '/calendar/v3/calendars/primary/events',
    event
  );
};

export const updateCalendarEvent = async (
  token: string,
  eventId: string,
  eventData: any
) => {
  const api = createAxiosInstance(token);

  const res = await api.patch(
    `/calendar/v3/calendars/primary/events/${eventId}`,
    eventData
  );

  return res.data; // 👈 IMPORTANT (you need this)
};

export const deleteCalendarEvent = async (
  token: string,
  eventId: string
) => {
  const api = createAxiosInstance(token);

  await api.delete(
    `/calendar/v3/calendars/primary/events/${eventId}`
  );
};