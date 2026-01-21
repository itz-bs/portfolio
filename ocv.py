import cv2

# Load your image
img = cv2.imread("C:/Users/Admin/Downloads/sample.png")

if img is None:
    print("Image not found. Check the path.")
    exit()

# Initial display mode
mode = 'original'

while True:
    if mode == 'original':
        display = img.copy()
        window_title = "Original"
    elif mode == 'grayscale':
        display = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        window_title = "Grayscale"
    elif mode == 'blur':
        display = cv2.GaussianBlur(img, (15, 15), 0)
        window_title = "Blurred"
    elif mode == 'edges':
        display = cv2.Canny(img, 100, 200)
        window_title = "Edges"
    else:
        display = img.copy()
        window_title = "Unknown Mode"

    cv2.imshow("Filter Switcher", display)

    key = cv2.waitKey(0) & 0xFF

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

cv2.destroyAllWindows()
