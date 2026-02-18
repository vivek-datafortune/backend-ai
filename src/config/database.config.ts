export const databaseConfig = {
  uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/agents-ai',
  options: {
    // Connection options - these are passed to the MongoDB driver
  },
};
