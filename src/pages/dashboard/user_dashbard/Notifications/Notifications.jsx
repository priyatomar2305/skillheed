import React, { useState } from 'react';

export const Notifications = () => {
  const [notifyAbout, setNotifyAbout] = useState('all');
  const [emailSettings, setEmailSettings] = useState({
    communication: true,
    marketing: false,
    social: true,
    security: false,
  });
  const [useMobileSettings, setUseMobileSettings] = useState(true);

  const handleUpdateNotifications = () => {
    console.log('Saving settings:', {
      notifyAbout,
      emailSettings,
      useMobileSettings,
    });
   
  };

  const Toggle = ({ checked, onChange, id }) => (
    <button
      type="button"
      id={`toggle-${id}`}
      role="switch"
      aria-checked={checked}
      aria-label={`Toggle ${id} notifications`}
      className={`
        relative inline-flex h-5 w-9 sm:h-6 sm:w-11
        items-center rounded-full
        transition-colors duration-200 ease-in-out
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${checked ? 'bg-blue-600' : 'bg-gray-200'}
      `}
      onClick={() => onChange(!checked)}
    >
      <span className="sr-only">
        {checked ? 'Enable' : 'Disable'} {id} notifications
      </span>
      <span
        className={`
          inline-block h-4 w-4 sm:h-5 sm:w-5
          transform rounded-full bg-white shadow-sm
          transition-transform duration-200 ease-in-out
          ${checked ? 'translate-x-4 sm:translate-x-5' : 'translate-x-0.5'}
        `}
      />
    </button>
  );

  return (
    <div className="w-full mx-auto bg-white">
      <div className="mb-4 md:block hidden">
        <h1 className="text-xl font-semibold">Notification Settings</h1>
      </div>

      <div className="space-y-6">
        {/* Notify About Section */}
        <div className="space-y-2">
          <h2 className="text-md font-medium">Notify me about...</h2>
          <div className="space-y-2">
            {[
              { value: 'all', label: 'All new messages' },
              { value: 'direct', label: 'Direct messages and mentions' },
              { value: 'nothing', label: 'Nothing' },
            ].map((option) => (
              <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="notifyAbout"
                  value={option.value}
                  checked={notifyAbout === option.value}
                  onChange={(e) => setNotifyAbout(e.target.value)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="text-gray-900 text-sm">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Email Notifications Section */}
        <div className="space-y-4">
          <h2 className="text-base font-medium">Email Notifications</h2>
          <div className="space-y-4">
            {[
              {
                id: 'communication',
                title: 'Communication emails',
                description: 'Receive emails about your account activity.',
              },
              {
                id: 'marketing',
                title: 'Marketing emails',
                description: 'Receive emails about new products, features, and more.',
              },
              {
                id: 'social',
                title: 'Social emails',
                description: 'Receive emails for friend requests, follows, and more.',
              },
              {
                id: 'security',
                title: 'Security emails',
                description: 'Receive emails about your account activity and security.',
              },
            ].map(({ id, title, description }) => (
              <div
                key={id}
                className="flex items-center justify-between p-3 sm:p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div className="space-y-1 flex-1 mr-4">
                  <h3 className="font-medium text-sm sm:text-base">{title}</h3>
                  <p className="text-xs sm:text-sm text-gray-500">{description}</p>
                </div>
                <Toggle
                  id={id}
                  checked={emailSettings[id]}
                  onChange={(checked) =>
                    setEmailSettings((prev) => ({ ...prev, [id]: checked }))
                  }
                />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Settings Section */}
        <div className="flex items-start space-x-2">
          <input
            type="checkbox"
            id="mobile"
            checked={useMobileSettings}
            onChange={(e) => setUseMobileSettings(e.target.checked)}
            className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <div className="space-y-1">
            <label htmlFor="mobile" className="font-medium block md:text-sm">
              Use different settings for my mobile devices
            </label>
            <p className="text-xs  text-gray-500">
              You can manage your mobile notifications in the mobile settings page.
            </p>
          </div>
        </div>

        {/* Update Button */}
        <button
          onClick={handleUpdateNotifications}
          className="w-full sm:w-auto px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Update notifications
        </button>
      </div>
    </div>
  );
};
