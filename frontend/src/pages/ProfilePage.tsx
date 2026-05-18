import React, { useRef, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

/**
 * Demonstrates: useRef for DOM manipulation (hidden file input)
 */
export default function ProfilePage() {
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatar, setAvatar] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create a local URL just for preview purposes
      const url = URL.createObjectURL(file);
      setAvatar(url);
    }
  };

  const triggerFileSelect = () => {
    // 💡 INTERVIEW: We use a ref to programmatically click the hidden file input
    fileInputRef.current?.click();
  };

  return (
    <div style={{ maxWidth: '600px' }}>
      <h1>Your Profile</h1>
      
      <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div 
            style={{ 
              width: '100px', height: '100px', borderRadius: '50%', 
              background: 'var(--color-primary)', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2.5rem', fontWeight: 600, overflow: 'hidden'
            }}
          >
            {avatar ? (
              <img src={avatar} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              user?.name.charAt(0).toUpperCase()
            )}
          </div>
          
          {/* Hidden file input */}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*"
            style={{ display: 'none' }} 
            aria-hidden="true"
          />
          
          <Button variant="secondary" size="sm" onClick={triggerFileSelect}>
            Change Avatar
          </Button>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Input label="Full Name" defaultValue={user?.name} />
          <Input label="Email Address" type="email" defaultValue={user?.email} />
          <Input label="Role" defaultValue={user?.role} disabled />
          <Button style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>Save Changes</Button>
        </div>
      </div>
    </div>
  );
}
