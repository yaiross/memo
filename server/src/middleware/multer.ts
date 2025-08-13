import { CONFIG } from "@/config";
import multer, { StorageEngine } from 'multer';

export const MAX_UPLOAD_FILES = 5;

const storage: StorageEngine = multer.diskStorage({
  destination: (req: Express.Request, file: Express.Multer.File, cb: (error: any, destination: string) => void) => {
    cb(null, `\\\\${CONFIG.UPLOADS.server}\\${CONFIG.UPLOADS.folder}\\${CONFIG.UPLOADS.nestedFolder}`);
  },
  filename: function (req: Express.Request, file: Express.Multer.File, cb: (error: any, destination: string) => void) {
    const decodeName: string = decodeURIComponent(file.originalname);
    const filename: string = Date.now() + '' + Math.round(Math.random() * 1E9 + 1E8).toFixed(0) + '-' + decodeName;
    cb(null, filename);
  }
});

export const upload = multer({ storage: storage });