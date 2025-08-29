from fastapi.testclient import TestClient
from main import app
import io

# 基于我们的 FastAPI app 创建一个“测试客户端”
client = TestClient(app)


# 这是一个测试用例，函数名也必须以 test_ 开头
def test_read_root():
    # 1. 使用客户端向 "/" 路径发送一个 GET 请求
    response = client.get("/")
    
    # 2. 断言（Assert）：检查返回的状态码是不是 200 (代表“成功”)
    assert response.status_code == 200
    
    # 3. 断言：检查返回的 JSON 内容是不是我们预期的样子
    assert response.json() == {"message": "Hello World！"}

def test_upload_image():
    fake_file_in_memory = io.BytesIO(b"a fake image content")

    response = client.post(
        "/upload-image",
        files={"image": ("test_image.jpg", fake_file_in_memory, "image/jpeg")}
    )

    assert response.status_code == 200
    data = response.json()

    assert data["filename"] == "test_image.jpg"
    assert data["info"] == "File saved successfully"
    assert data["pose_results"] is not None
    assert "nose" in data["pose_results"]