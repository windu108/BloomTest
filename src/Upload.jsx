import { useLocation } from "react-router-dom";

function Upload() {
  const location = useLocation();

  const image = location.state?.image;

  return (
    <div>
      <h1>Upload Complete!</h1>

      {image ? (
        <>
          <p>Your image:</p>

          <img
            src={URL.createObjectURL(image)}
            alt="Uploaded preview"
            width="300"
          />
        </>
      ) : (
        <p>No image was uploaded.</p>
      )}
    </div>
  );
}

export default Upload;