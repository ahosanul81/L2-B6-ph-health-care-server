import app from "./app";
import { envVars } from "./app/config/env";

// Start the server

function bootstrap() {
  try {
    app.listen(envVars.PORT, () => {
      console.log(`Server is running on http://localhost:${envVars.PORT}`);
    });
  } catch (error) {
    console.log("Failed to start server", error);
  }
}
bootstrap();
