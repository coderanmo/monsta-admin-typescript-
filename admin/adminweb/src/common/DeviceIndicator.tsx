import { useState, useEffect } from 'react';

type DeviceType = 'mobile' | 'tablet' | 'desktop';

const DeviceIndicator = () => {
    const [deviceType, setDeviceType] = useState<DeviceType>('desktop');

    useEffect(() => {
        const updateDeviceType = () => {
            const width = window.innerWidth;
            if (width < 768) {
                setDeviceType('mobile');
            } else if (width >= 768 && width < 1024) {
                setDeviceType('tablet');
            } else {
                setDeviceType('desktop');
            }
        };

        // Set initial device type
        updateDeviceType();

        // Add event listener for window resize
        window.addEventListener('resize', updateDeviceType);

        // Cleanup
        return () => window.removeEventListener('resize', updateDeviceType);
    }, []);

    const getBadgeStyles = () => {
        switch (deviceType) {
            case 'mobile':
                return 'bg-green-500 text-white';
            case 'tablet':
                return 'bg-orange-500 text-white';
            case 'desktop':
                return 'bg-blue-500 text-white';
            default:
                return 'bg-gray-500 text-white';
        }
    };

    return (
        <div
            className={`fixed bottom-4 right-4 z-[99999] px-4 py-2 rounded-lg font-bold text-sm shadow-lg animate-pulse ${getBadgeStyles()}`}
        >
            {deviceType.toUpperCase()}
        </div>
    );
};

export default DeviceIndicator;
