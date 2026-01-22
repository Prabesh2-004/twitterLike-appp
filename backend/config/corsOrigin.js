import allowOrigin from "./allowOrigin.js";

export const corsOrigin = {
    origin: (origin ,callback) => {
        if(allowOrigin.indexOf(origin) !== -1 || !origin) {
            callback(null, true)
        } else {
            callback(new Error('Not allowed by cors'))
        }
    },
    Credential: true
}