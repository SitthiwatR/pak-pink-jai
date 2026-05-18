# Pak Pink Jai Mockup Sequence Diagram

This diagram describes the current mockup UI flow. Backend analytics, safety rules, and scoring governance are treated as future implementation layers for the demo narrative.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant App as React App
    participant Home as Home / Dashboard
    participant Checkin as Mood Check-in
    participant Chatbot as Pak Pink Jai AI
    participant Horo as Daily Tarot
    participant Insights as Insights / Freud Score
    participant Browser as Browser APIs
    participant Maps as Google Maps
    participant Backend as Future Governed Analytics

    User->>App: Open Pak Pink Jai
    App->>App: Load mock profile and local state
    App->>Home: Render Home screen
    Home-->>User: Show calm hero, breathing motion, check-in CTA, chat CTA

    alt User checks in from Home
        User->>Home: Tap Check in now
        Home->>Checkin: Open full-screen check-in
        Checkin-->>User: Ask mood, emotion labels, context, optional note
        User->>Checkin: Complete check-in
        Checkin->>App: Return selected mood
        App->>App: Store todayMood and append moodLogs
        App->>Home: Refresh Home with mood-aware content
        Home-->>User: Show mood card, actions, recommendations, places
    end

    opt User requests nearby places
        Home->>Browser: Request geolocation permission
        Browser-->>Home: Return coordinates or error
        Home-->>User: Show nearby place options
        User->>Home: Tap place recommendation
        Home->>Maps: Open map search/navigation URL
    end

    alt User chats before checking in
        User->>App: Navigate to Chatbot
        App->>Chatbot: Render chat screen
        Chatbot-->>User: Ask how the user feels
        User->>Chatbot: Send reflection text
        Chatbot->>Chatbot: Generate rule-based mock response
        Chatbot-->>User: Return supportive reflection prompt
        Chatbot->>App: Sync chat messages
        User->>App: Try to leave Chatbot
        App->>App: Infer likely mood from chat keywords
        App-->>User: Ask whether inferred mood feels right
        alt User accepts inferred mood
            User->>App: Confirm mood
            App->>App: Store mood log and continue navigation
        else User changes mood
            User->>App: Choose change mood
            App->>Checkin: Open mood check-in
        else User skips
            User->>App: Skip for now
            App->>App: Continue navigation without mood log
        end
    end

    alt User opens Horoscope
        User->>App: Navigate to Horo
        App->>Horo: Render Daily Tarot
        User->>Horo: Pick a card
        Horo-->>User: Reveal card image
        alt todayMood exists
            Horo-->>User: Show guidance, affirmation, mindful action
        else No mood check-in yet
            Horo-->>User: Ask for mood check-in before full guidance
            User->>Horo: Tap check-in
            Horo->>Checkin: Open mood check-in
        end
    end

    opt User opens Insights
        User->>App: Navigate to Insights
        App->>Insights: Pass mood log state
        Insights->>Backend: Future: request governed analytics and Freud Score
        Backend-->>Insights: Future: explainable trend indicators
        Insights-->>User: Show mock Freud Score, mood history, monthly pattern
    end
```

## Demo Note

For the mockup, UI values such as `Freud Score` are sample indicators. In the demo story, they represent a future governed analytics layer that would use consent-based check-ins and explainable trend logic. They should be described as reflective indicators, not diagnosis or medical advice.
