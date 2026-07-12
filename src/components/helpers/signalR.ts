import * as signalR from "@microsoft/signalr";

let connection = null;

export const startSignalRConnection = async (userId, onInboxUpdated) => {
  try {
    // Prevent multiple connections
    if (connection && connection.state === signalR.HubConnectionState.Connected) {
      return connection;
    }

    connection = new signalR.HubConnectionBuilder()
      .withUrl(
        `${process.env.REACT_APP_HOST}WorkOrderAssignments/hubs/workorders`,
        {
          transport: signalR.HttpTransportType.WebSockets,
          skipNegotiation: true,
        }
      )
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    // ✅ Listen for InboxUpdated
    connection.on("InboxUpdated", (payload) => {

      // Handle [12345] case
      const value = Array.isArray(payload) ? payload[0] : payload;

      if (onInboxUpdated) {
        onInboxUpdated(value);
      }
    });

    // ✅ Start connection
    await connection.start();
    console.log("SignalR connected");

    // ✅ Join group (same as Python)
    await connection.invoke("JoinUserGroup", userId);

    return connection;
  } catch (error) {
    console.error("SignalR Connection Error:", error);
  }
};

export const stopSignalRConnection = async () => {
  if (connection) {
    await connection.stop();
    connection = null;
    console.log("SignalR disconnected");
  }
};
