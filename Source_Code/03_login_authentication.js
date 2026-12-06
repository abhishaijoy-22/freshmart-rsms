/*
 * 3. Secure login (hashed password, roles, approval)
 * Project : FreshMart RSMS (Retail Store Management System)
 * Source  : database.js -> RSMSDatabase.login()
 * Purpose : Passwords are stored as hashes (rsmsHash, SHA-256 in database.js); pending/inactive accounts cannot sign in
 */

function rsmsHash(message) { /* SHA-256, full code in database.js */ }

// (excerpt: the method below belongs to class RSMSDatabase in database.js)
class RSMSDatabase {
  login(username, password) {
    const user = this.data.users.find(u => u.username.toLowerCase() === username.toLowerCase().trim());
    if (!user) {
      return { success: false, message: "User not found." };
    }
    if (user.password !== rsmsHash(password)) {
      return { success: false, message: "Invalid password." };
    }
    if (user.status === "pending") {
      return { success: false, message: "Your account is waiting for approval by the Administrator." };
    }
    if (user.status !== "active") {
      return { success: false, message: "User account is inactive. Please contact Administrator." };
    }
    this.actor = user.name;
    this.logActivity('Login', `${user.name} signed in as ${user.role}`);
    return {
      success: true,
      user: {
        userId: user.userId,
        name: user.name,
        username: user.username,
        role: user.role
      }
    };
  }
}
