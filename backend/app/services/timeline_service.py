import json
from app.schemas.session import CreateSessionRequest, TimelineSchema


class TimelineService:
    @staticmethod
    def generate_timeline(request: CreateSessionRequest) -> TimelineSchema:
        """
        Generates a structured alternate timeline based on user choice.
        Validated strictly against TimelineSchema.
        """
        # Determine alternate setting and career context from user's decision
        dec = request.decision.strip()
        goal = request.current_goal.strip()
        focus = (request.explore_focus or "").strip()

        # Parse key aspects or construct grounded alternate timeline
        city_setting = "An alternate city that opened up through this choice"
        if "chennai" in dec.lower() and "bangalore" in dec.lower():
            city_setting = "Bangalore, India" if "instead of" in dec.lower() and "chennai" in dec.lower() else "Chennai, India"
        elif "abroad" in dec.lower() or "overseas" in dec.lower():
            city_setting = "Berlin, Germany (living overseas)"
        elif "startup" in dec.lower():
            city_setting = "A quiet tech hub studio apartment"

        career = f"Working on {goal.lower() if goal else 'a craft and independent practice'}"
        if "startup" in dec.lower() or "founder" in dec.lower():
            career = "Early-stage startup founder navigating product-market discovery"
        elif "master" in dec.lower() or "degree" in dec.lower() or "study" in dec.lower():
            career = "Research fellow pursuing advanced academic and industry projects"
        elif "switch" in dec.lower() or "transition" in dec.lower():
            career = "Specialized consultant in your chosen alternate discipline"

        tone = "Reflective, grounded, acknowledging both the thrill and the quiet uncertainties of this path"

        uncertainties = [
            "Wondering what momentum was left behind on the original path",
            "Balancing autonomy with long-term stability in this environment",
        ]
        if focus:
            uncertainties.append(f"Reflecting on: {focus}")

        timeline = TimelineSchema(
            decision=dec,
            career=career,
            city_or_setting=city_setting,
            key_event_1="Navigated the initial rupture and uncertainty during the first year of making the leap.",
            key_event_2="Built a distinct circle of peers and learned the specific tradeoffs of this path.",
            tone=tone,
            uncertainties=uncertainties,
        )

        return timeline

