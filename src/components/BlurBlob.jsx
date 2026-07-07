import React from "react";
import PropTypes from "prop-types";

const BlurBlob = ({
  position = { top: "50%", left: "50%" },
  size = { width: "300px", height: "300px" },
}) => {
  const { top, left } = position;
  const { width, height } = size;

  return (
    <div
      className="absolute pointer-events-none -z-10"
      aria-hidden="true"
      style={{
        top,
        left,
        width,
        height,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div className="w-full h-full rounded-full bg-[#8245ec] opacity-20 blur-3xl animate-blob" />
    </div>
  );
};

BlurBlob.propTypes = {
  position: PropTypes.shape({
    top: PropTypes.string,
    left: PropTypes.string,
  }),
  size: PropTypes.shape({
    width: PropTypes.string,
    height: PropTypes.string,
  }),
};

export default BlurBlob;