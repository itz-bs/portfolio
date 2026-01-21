import cv2
import numpy as np
import mediapipe as mp

# Setup MediaPipe for hand tracking
mp_hands = mp.solutions.hands
hands = mp_hands.Hands(max_num_hands=2)
mp_draw = mp.solutions.drawing_utils

# Webcam setup
cap = cv2.VideoCapture(0)

canvas = None
draw_color = (139, 1, 1)  # Dark blue
drawing = False

while True:
    success, frame = cap.read()
    if not success:
        break

    frame = cv2.flip(frame, 1)
    if canvas is None:
        canvas = np.zeros_like(frame)

    # Convert to RGB for MediaPipe
    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    result = hands.process(rgb)

    if result.multi_hand_landmarks:
        for hand_landmarks in result.multi_hand_landmarks:
            lm_list = hand_landmarks.landmark

            # Get index finger tip (landmark 8)
            h, w, _ = frame.shape
            x = int(lm_list[8].x * w)
            y = int(lm_list[8].y * h)

            if drawing:
                cv2.circle(frame, (x, y), 8, draw_color, -1)
                cv2.circle(canvas, (x, y), 8, draw_color, -1)

            mp_draw.draw_landmarks(frame, hand_landmarks, mp_hands.HAND_CONNECTIONS)

    # Merge drawing on canvas with live frame
    frame = cv2.addWeighted(frame, 1, canvas, 0.8, 0)

    cv2.putText(frame, "Press 'd' to toggle draw, 'c' to clear, 'q' to quit", (10, 30),
                cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)

    cv2.imshow("Air Draw", frame)

    key = cv2.waitKey(1) & 0xFF
    if key == ord('q'):
        break
    elif key == ord('c'):
        canvas = np.zeros_like(frame)
    elif key == ord('d'):
        drawing = not drawing

cap.release()
cv2.destroyAllWindows()
