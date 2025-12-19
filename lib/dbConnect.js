import mongoose from "mongoose";

const isConnected = mongoose.connections[0]?.readyState; 
// 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting

const dbConnect = async () => {
  if (isConnected === 1) {
    console.log("Already connected to DB");
    return mongoose.connections[0];
  }

  try {
    const conn = await mongoose.connect(process.env.DB);

    console.log("DB Connection Success:", conn.connection.name);
    return conn;
  } catch (error) {
    console.error("Failed To Connect with Database", error);
    process.exit(1);
  }
};

export default dbConnect;
