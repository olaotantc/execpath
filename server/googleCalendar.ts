import { google } from 'googleapis';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings?.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  if (!hostname) {
    console.warn('REPLIT_CONNECTORS_HOSTNAME not set, Google Calendar sync unavailable');
    return null;
  }
  
  const replIdentity = process.env.REPL_IDENTITY;
  const webRenewal = process.env.WEB_REPL_RENEWAL;
  
  const xReplitToken = replIdentity
    ? 'repl ' + replIdentity
    : webRenewal
    ? 'depl ' + webRenewal
    : null;

  if (!xReplitToken) {
    console.warn('X_REPLIT_TOKEN not found, Google Calendar sync unavailable');
    return null;
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=google-calendar',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings?.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    console.warn('Google Calendar not connected');
    return null;
  }
  return accessToken;
}

// WARNING: Never cache this client.
// Access tokens expire, so a new client must be created each time.
export async function getUncachableGoogleCalendarClient() {
  const accessToken = await getAccessToken();
  
  if (!accessToken) {
    return null;
  }

  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({
    access_token: accessToken
  });

  return google.calendar({ version: 'v3', auth: oauth2Client });
}

export async function createCalendarEvent(title: string, startTime: Date, endTime: Date) {
  try {
    const calendar = await getUncachableGoogleCalendarClient();
    if (!calendar) {
      console.warn('Google Calendar client not available, skipping sync');
      return null;
    }
    
    const event = {
      summary: title,
      start: {
        dateTime: startTime.toISOString(),
        timeZone: 'UTC',
      },
      end: {
        dateTime: endTime.toISOString(),
        timeZone: 'UTC',
      },
    };

    const response = await calendar.events.insert({
      calendarId: 'primary',
      requestBody: event,
    });

    return response.data.id || null;
  } catch (error) {
    console.error('Error creating Google Calendar event:', error);
    return null;
  }
}

export async function updateCalendarEvent(eventId: string, title: string, startTime: Date, endTime: Date) {
  try {
    const calendar = await getUncachableGoogleCalendarClient();
    if (!calendar) {
      console.warn('Google Calendar client not available, skipping sync');
      return false;
    }
    
    const event = {
      summary: title,
      start: {
        dateTime: startTime.toISOString(),
        timeZone: 'UTC',
      },
      end: {
        dateTime: endTime.toISOString(),
        timeZone: 'UTC',
      },
    };

    await calendar.events.update({
      calendarId: 'primary',
      eventId: eventId,
      requestBody: event,
    });

    return true;
  } catch (error) {
    console.error('Error updating Google Calendar event:', error);
    return false;
  }
}

export async function deleteCalendarEvent(eventId: string) {
  try {
    const calendar = await getUncachableGoogleCalendarClient();
    if (!calendar) {
      console.warn('Google Calendar client not available, skipping sync');
      return false;
    }
    
    await calendar.events.delete({
      calendarId: 'primary',
      eventId: eventId,
    });

    return true;
  } catch (error) {
    console.error('Error deleting Google Calendar event:', error);
    return false;
  }
}
