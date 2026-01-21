import cv2
import time

# Start webcam
cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("Cannot open webcam")
    exit()

mode = 'original'

while True:
    ret, frame = cap.read()
    if not ret:
        print("Failed to grab frame")
        break

    # Apply filter
    if mode == 'original':
        display = frame.copy()
    elif mode == 'grayscale':
        display = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    elif mode == 'blur':
        display = cv2.GaussianBlur(frame, (15, 15), 0)
    elif mode == 'edges':
        display = cv2.Canny(frame, 100, 200)
    else:
        display = frame.copy()

    # Show output
    cv2.imshow("Webcam Filter", display)

    # Handle key press
    key = cv2.waitKey(1) & 0xFF

    if key == ord('q'):
        break
    elif key == ord('o'):
        mode = 'original'
    elif key == ord('g'):
        mode = 'grayscale'
    elif key == ord('b'):
        mode = 'blur'
    elif key == ord('e'):
        mode = 'edges'
    elif key == ord('s'):
        # Save snapshot with timestamp
        filename = f"snapshot_{int(time.time())}.jpg"
        cv2.imwrite(filename, display)
        print(f"✅ Saved snapshot as {filename}")

# Cleanup
cap.release()
cv2.destroyAllWindows()

