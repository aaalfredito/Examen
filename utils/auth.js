const USERS_OBJECT_TYPE = 'system_user';

async function initializeUsers() {
  try {
    const existingUsers = await trickleListObjects(USERS_OBJECT_TYPE, 10, true);
    if (existingUsers.items.length === 0) {
      const defaultUsers = [
        { username: 'super1', password: 'super123', role: 'superuser', name: 'Super Usuario 1' },
        { username: 'super2', password: 'super123', role: 'superuser', name: 'Super Usuario 2' },
        { username: 'admin1', password: 'admin123', role: 'admin', name: 'Administrador 1' },
        { username: 'admin2', password: 'admin123', role: 'admin', name: 'Administrador 2' },
        { username: 'user1', password: 'user123', role: 'user', name: 'Usuario 1' },
        { username: 'user2', password: 'user123', role: 'user', name: 'Usuario 2' }
      ];
      
      for (const user of defaultUsers) {
        await trickleCreateObject(USERS_OBJECT_TYPE, user);
      }
    }
  } catch (error) {
    console.error('Error initializing users:', error);
  }
}

async function authenticateUser(username, password) {
  try {
    await initializeUsers();
    const users = await trickleListObjects(USERS_OBJECT_TYPE, 100, true);
    const user = users.items.find(u => 
      u.objectData.username === username && u.objectData.password === password
    );
    return user ? user.objectData : null;
  } catch (error) {
    console.error('Authentication error:', error);
    return null;
  }
}