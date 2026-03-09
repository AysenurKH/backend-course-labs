import DatabaseService from "../service/DatabaseService.js"

class UsersModel {

    async getAllUsers() {
        const query = 'SELECT * FROM user'
        return await DatabaseService.query(query)
    }

    async getUserById(userId) {
        const query = 'SELECT * FROM user WHERE id = ?'
        const foundUserArray = await DatabaseService.query(query, [userId])
        return foundUserArray[0]
    }

    async createUser(user) {
        const { username, password, email } = user
        const query = 'INSERT INTO user (username, password, email) VALUES (?, ? , ?)'
        const result = await DatabaseService.query(query, [username, password, email])
        return result.insertId
    }

    async updateUser(userId, user) {
        const {username, password, email} = user
        const query = 'UPDATE user SET username = ?, password = ?, email = ? WHERE id = ?'
        const result = await DatabaseService.query(query, [username, password, email, userId])
        return result.affectedRows > 0
    }

    async deleteUser(userId) {
        const query = 'DELETE FROM user WHERE id = ?'
        const result = await DatabaseService.query(query, [userId])
        return result.affectedRows >0
    }

    async deleteAllUsers() {
        const query = 'DELETE FROM user'
        const result = await DatabaseService.query(query)
        console.log(result)
        const resultBoolean = result.affectedRows >0
        console.log(resultBoolean)
        return resultBoolean
    }
}

export default new UsersModel()