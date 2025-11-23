import multer from 'multer'

// Configure multer for file uploads (in-memory storage)
const upload = multer({ storage: multer.memoryStorage() })

export { upload }
