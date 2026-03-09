import { app } from './src/express.js'
import DatabaseService from './src/service/DatabaseService.js'

await DatabaseService.connect()
const port = process.env.PORT || 3000

app.listen(port, () => {
    console.log(`Listening on port ${port}`)
})