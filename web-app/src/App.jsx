import React, { useState, useRef, useEffect } from 'react';

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [results, setResults] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  // 1. 创建一个 "ref"，用来获取 canvas 元素
  const canvasRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setResults(null);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a file first!");
      return;
    }
    const formData = new FormData();
    formData.append('image', selectedFile);
    try {
      const response = await fetch('http://localhost:8000/upload-image', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Error uploading the file:", error);
      alert("An error occurred during upload.");
    }
  };

  // 2. useEffect: 当 imagePreview 或 results 变化时，执行这里的代码
  useEffect(() => {
    if (imagePreview && results && canvasRef.current) {
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      const image = new Image();
      image.src = imagePreview;

      // 3. 必须等图片加载完，才能开始在上面画画
      image.onload = () => {
        // 将画板尺寸设置为和图片一样大
        canvas.width = image.width;
        canvas.height = image.height;
        // 先把图片画在画板上作为背景
        context.drawImage(image, 0, 0);

        // 4. 遍历后端返回的坐标点，并画出来
        const keypoints = results.pose_results;
        context.fillStyle = 'red'; // 设置圆点的颜色
        for (const key in keypoints) {
          const point = keypoints[key];
          context.beginPath();
          context.arc(point[0], point[1], 5, 0, 2 * Math.PI); // 画一个半径为5的圆
          context.fill();
        }
      };
    }
  }, [results, imagePreview]); // 依赖项数组

  return (
    <div>
      <h1>PosePilot Frontend</h1>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload Image</button>

      <div>
        {/* 5. 用 canvas 替代之前的 img 标签 */}
        <canvas ref={canvasRef} style={{ maxWidth: '500px', marginTop: '20px' }}></canvas>
      </div>
    </div>
  )
}

export default App;