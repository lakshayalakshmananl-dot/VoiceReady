
def calculate_metrics(words):

    if not words:
        return {
            "wpm": 0,
            "filler_count": 0,
            "fillers": [],
            "long_pauses": []
        }

    # Calculate speaking duration
    start_time = words[0]["start"]
    end_time = words[-1]["end"]

    duration = end_time - start_time

    # Calculate words per minute
    wpm = round((len(words) / duration) * 60) if duration > 0 else 0

    # Detect filler words
    filler_list = ["um", "uh", "erm", "hmm", "like"]

    fillers = [
        word["word"].lower().strip(".,!?")
        for word in words
        if word["word"].lower().strip(".,!?") in filler_list
    ]

    # Detect long pauses
    long_pauses = []

    for i in range(1, len(words)):
        pause = words[i]["start"] - words[i - 1]["end"]

        if pause > 1:
            long_pauses.append(round(pause, 2))

    return {
        "wpm": wpm,
        "filler_count": len(fillers),
        "fillers": fillers,
        "long_pauses": long_pauses
    }
