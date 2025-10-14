import static spark.Spark.*;
import com.google.gson.Gson;

public class AIStudyBuddy {
    public static void main(String[] args) {
        port(8080);

        // Serve frontend files from your external folder
        staticFiles.externalLocation("C:/Users/Nxtge/ai-study-buddy/frontend");

        // API endpoint for explanation
        get("/explain", (req, res) -> {
            String topic = req.queryParams("topic");
            if (topic == null || topic.isEmpty()) topic = "Nothing provided";

            String explanation = callOpenAI(topic); // Replace with actual OpenAI call
            res.type("application/json");
            return new Gson().toJson(new Response(explanation));
        });
    }

    // Dummy OpenAI call (replace with real API call)
    static String callOpenAI(String topic) {
        return "This is a sample explanation for: " + topic;
    }

    static class Response {
        String explanation;
        Response(String explanation) { this.explanation = explanation; }
    }
}
