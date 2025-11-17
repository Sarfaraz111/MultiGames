
import React from 'react';
import { AD_BANNER_CODE_728x90 } from '../constants';

const AdBanner: React.FC = () => {
    // This component uses dangerouslySetInnerHTML, which is a common pattern
    // for embedding third-party ad scripts that are designed to be
    // copy-pasted as-is into HTML. While not ideal, it's often the
    // only way to make them work in a React SPA.
    return (
        <div className="flex justify-center my-4">
            <div dangerouslySetInnerHTML={{ __html: AD_BANNER_CODE_728x90 }} />
        </div>
    );
};

export default AdBanner;
