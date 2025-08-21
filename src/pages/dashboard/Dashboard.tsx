import { useState, useEffect } from 'react';

// تعریف نوع داده‌های پاسخ API
interface DogImageResponse {
  message: string;
  status: string;
}

// هوک برای fetch تصویر سگ
const useFetchDogImage = () => {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDogImage = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('https://dog.ceo/api/breeds/image/random');
      
      if (!response.ok) {
        throw new Error(`خطای HTTP! وضعیت: ${response.status}`);
      }
      
      const data: DogImageResponse = await response.json();
      
      if (data.status === 'success') {
        setImageUrl(data.message);
      } else {
        throw new Error('پاسخ API ناموفق بود');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطای ناشناخته رخ داد');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDogImage();
  }, []);

  return { imageUrl, loading, error, refetch: fetchDogImage };
};

// کامپوننت نمایش تصویر سگ
const Dashboard: React.FC = () => {
  const { imageUrl, loading, error, refetch } = useFetchDogImage();

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <p>در حال بارگذاری تصویر سگ...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
        <p>خطا: {error}</p>
        <button 
          onClick={refetch}
          style={{ padding: '10px 20px', marginTop: '10px' }}
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>تصویر تصادفی سگ</h2>
      {imageUrl && (
        <div>
          <img 
            src={imageUrl} 
            alt="تصویر سگ" 
            style={{ 
              maxWidth: '100%', 
              height: 'auto', 
              borderRadius: '10px',
              maxHeight: '400px'
            }}
          />
          <div style={{ marginTop: '15px' }}>
            <button 
              onClick={refetch}
              style={{ 
                padding: '10px 20px', 
                backgroundColor: '#007bff', 
                color: 'white', 
                border: 'none', 
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              تصویر بعدی
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;