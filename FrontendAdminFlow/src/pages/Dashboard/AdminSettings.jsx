import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, Globe, Shield, Bell, Zap, 
  Database, Mail, ChevronDown, Save, 
  Search, Moon, User, Eye, EyeOff, RefreshCw,
  CheckCircle, X
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('General');
  const [isMaintenanceMode, setIsMaintenanceMode] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [generalSettings, setGeneralSettings] = useState({
    organizationName: 'Support Hub',
    timezone: 'UTC-5 (Eastern Time)',
    language: 'English (US)',
  });

  const [emailSettings, setEmailSettings] = useState({
    smtpHost: 'Support hub',
    smtpPort: '587',
    fromAddress: 'noreply@supporthub.io'
  });

  const [storageSettings, setStorageSettings] = useState({
    retention: '365',
    backupFrequency: 'Daily',
    compression: true,
    usage: [
      { label: 'Execution Logs', current: 4.2, total: 10, color: 'bg-[#8B5CF6]' },
      { label: 'Audit Trails', current: 1.8, total: 5, color: 'bg-[#6366F1]' },
      { label: 'Attachments', current: 8.1, total: 20, color: 'bg-[#3B82F6]' },
    ]
  });

  const [integrationSettings, setIntegrationSettings] = useState({
    autoRetry: true,
    debugMode: false,
    services: [
      { name: 'Stripe', status: 'Connected', color: 'green' },
      { name: 'Slack', status: 'Degraded', color: 'orange' },
      { name: 'Salesforce', status: 'Connected', color: 'green' },
      { name: 'Jira', status: 'Connected', color: 'green' },
      { name: 'HubSpot', status: 'Disconnected', color: 'gray' },
    ]
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailAlerts: true,
    slaBreach: true,
    aiAnomaly: true,
    weeklySummary: true
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactor: true,
    sso: false,
    sessionTimeout: '8',
    auditLogging: true,
    ipWhitelist: false,
    apiSecret: '••••••••••••••••••••••••••••'
  });

  const [showApiKey, setShowApiKey] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadSettings = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/system-settings`, {
          credentials: 'include',
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error('Unable to load system settings');

        const { configuration } = await response.json();
        if (!isMounted || !configuration) return;

        if (configuration.general) setGeneralSettings((current) => ({ ...current, ...configuration.general }));
        if (typeof configuration.maintenanceMode === 'boolean') setIsMaintenanceMode(configuration.maintenanceMode);
        if (configuration.security) setSecuritySettings((current) => ({ ...current, ...configuration.security }));
        if (configuration.notifications) setNotificationSettings((current) => ({ ...current, ...configuration.notifications }));
        if (configuration.integrations) setIntegrationSettings((current) => ({ ...current, ...configuration.integrations }));
        if (configuration.storage) setStorageSettings((current) => ({ ...current, ...configuration.storage, usage: current.usage }));
        if (configuration.email) setEmailSettings((current) => ({ ...current, ...configuration.email }));
      } catch (error) {
        if (isMounted) setSaveError(error.message || 'Unable to load system settings');
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    loadSettings();
    return () => { isMounted = false; };
  }, []);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setSaveError('');
      const response = await fetch(`${API_BASE_URL}/system-settings`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          configuration: {
            general: generalSettings,
            maintenanceMode: isMaintenanceMode,
            security: securitySettings,
            notifications: notificationSettings,
            integrations: integrationSettings,
            storage: { ...storageSettings, usage: undefined },
            email: emailSettings,
          },
        }),
      });
      if (!response.ok) throw new Error('Unable to save system settings');

      setIsSaved(true);
      setShowNotification(true);
      setTimeout(() => setIsSaved(false), 3000);
      setTimeout(() => setShowNotification(false), 4000);
    } catch (error) {
      setSaveError(error.message || 'Unable to save system settings');
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = [
    { id: 'General', icon: Globe, label: 'General' },
    { id: 'Security', icon: Shield, label: 'Security' },
    { id: 'Notifications', icon: Bell, label: 'Notifications' },
    { id: 'Integrations', icon: Zap, label: 'Integrations' },
    { id: 'Storage', icon: Database, label: 'Data & Storage' },
    { id: 'Email', icon: Mail, label: 'Email' },
  ];

  const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.4
    }
  })
};

const buttonHover = {
  scale: 1.05,
  y: -2,
  transition: { duration: 0.2 }
};

const buttonTap = {
  scale: 0.95
};

  return (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="flex flex-col gap-6 pb-10 font-['Inter'] relative"
  >
        {/* Success Notification Toast */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -20, x: 20 }}
            className="absolute -top-4 right-0 z-[100] flex items-center gap-3 px-6 py-3 bg-[#ECFDF5] border border-[#D1FAE5] rounded-[14px] shadow-lg"
          >
            <div className="text-[#10B981] bg-white rounded-full">
              <CheckCircle size={18} />
            </div>
            <span className="text-[#065F46] text-sm font-bold tracking-tight">Settings saved successfully</span>
            <motion.button
              onClick={() => setShowNotification(false)}
              className="ml-4 text-[#A7F3D0] hover:text-[#059669] transition-colors"
            >
              <X size={16} strokeWidth={3} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2 }}
  className="flex justify-between items-start pt-8"
>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <div className="text-[#5D5FEF] bg-blue-50 dark:bg-blue-900/20 p-2 rounded-xl">
              <Settings size={32} />
            </div>
            <h1 className="text-[32px] font-bold text-gray-900 dark:text-white tracking-tight">System Settings</h1>
          </div>
          <p className="text-[14px] text-gray-500 dark:text-gray-400 mt-1 ml-2">
            Configure platform-wide settings and preferences
          </p>
        </div>
        <motion.button
  whileHover={{
    scale: 1.05,
    y: -3,
    boxShadow: "0 15px 35px rgba(93,95,239,0.25)"
  }}
  whileTap={{
    scale: 0.95
  }}
          onClick={handleSave}
          disabled={isSaving || isLoading}
          className={`flex items-center gap-2 px-6 py-3 rounded-[12px] font-bold transition-all shadow-lg active:scale-95 text-sm ${
            isSaved 
              ? 'bg-[#008000] text-white shadow-green-900/10' 
              : 'bg-[#5D5FEF] text-white shadow-indigo-500/10 hover:bg-[#4D4FDF]'
          }`}
        >
          {isSaved ? <CheckCircle size={20} strokeWidth={2.5} /> : <Save size={18} />}
          {isSaving ? 'Saving...' : isSaved ? 'Saved' : 'Save Changes'}
        </motion.button>
         </motion.div>

      {saveError && (
        <p className="text-sm font-medium text-red-500">{saveError}</p>
      )}

      <div className="flex flex-col lg:flex-row gap-8 mt-6">
        {/* Settings Sidebar Tabs */}
        <div className="w-full lg:w-64 flex flex-col gap-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <motion.button
  key={tab.id}
  layout
  whileHover={{ x: 8, scale: 1.02 }}
  whileTap={{ scale: 0.97 }}
  onClick={() => setActiveTab(tab.id)}
  className={`relative overflow-hidden flex items-center gap-3 px-5 py-3 rounded-xl border transition-all duration-300 ${
  isActive
    ? "border-[#5D5FEF] bg-blue-50 dark:bg-blue-900/20 text-[#5D5FEF] font-bold"
    : "border-gray-200 dark:border-[#334155] text-gray-500 hover:border-[#5D5FEF] hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-700 dark:hover:text-gray-300"
}`}
>
  {isActive && (
    <motion.div
      layoutId="activeTab"
      className="absolute inset-0 rounded-xl bg-blue-50 dark:bg-blue-900/20"
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
      }}
    />
  )}

  <div className="relative z-10 flex items-center gap-3">
    <tab.icon
      size={20}
      strokeWidth={isActive ? 2.5 : 2}
    />
    <span className="text-[15px]">{tab.label}</span>
  </div>
</motion.button>            );
          })}
        </div>

        {/* Settings Content Area */}
        <motion.div
  layout
  variants={cardVariants}
  initial="hidden"
  animate="visible"
  className="flex-1 bg-white dark:bg-[#0F172A] rounded-[24px] border border-gray-100 dark:border-gray-800 shadow-sm p-12 min-h-[600px]"
>
   <AnimatePresence mode="wait">
            {activeTab === 'General' && (
              <motion.div
                key="general"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-0"
              >
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-12">General Configuration</h3>
                
                <div className="space-y-0 max-w-full">
                  {/* Organization Name */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Organization Name</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">The display name of your organization</p>
                    </div>
                    <input 
                      type="text" 
                      value={generalSettings.organizationName}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, organizationName: e.target.value })}
                      className="w-[260px] px-4 py-2.5 bg-white dark:bg-gray-800/20 border border-gray-100 dark:border-gray-800 rounded-[12px] text-sm outline-none transition-all dark:text-gray-300 text-gray-700 shadow-sm"
                    />
                  </div>

                  {/* Timezone */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Timezone</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Default timezone for all system timestamps</p>
                    </div>
                    <div className="relative w-[260px]">
                  <select
  value={generalSettings.timezone}
  onChange={(e) => setGeneralSettings({ ...generalSettings, timezone: e.target.value })}
  style={{ colorScheme: "dark" }}
  className="w-full appearance-none px-5 py-2.5
    bg-white dark:bg-[#1E293B]
    border border-[#5D5FEF]
    rounded-2xl
    text-gray-700 dark:text-white
    dark:[color-scheme:dark]
    pr-10 cursor-pointer
    focus:ring-2 focus:ring-[#5D5FEF]
    shadow-sm"
>
                        <option>UTC-5 (Eastern Time)</option>
                        <option>UTC-6 (Central Time)</option>
                        <option>UTC-7 (Mountain Time)</option>
                        <option>UTC-8 (Pacific Time)</option>
                        <option>UTC+0 (Greenwich)</option>
                        <option>UTC+1 (Central Europe)</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-800 dark:text-gray-200 pointer-events-none" size={20} strokeWidth={3} />
                    </div>
                  </div>

                  {/* Default Language */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Default Language</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Platform-wide interface language</p>
                    </div>
                    <input 
                      type="text" 
                      value={generalSettings.language}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, language: e.target.value })}
                      className="w-[260px] px-4 py-2.5 bg-white dark:bg-gray-800/20 border border-gray-100 dark:border-gray-800 rounded-[12px] text-sm outline-none transition-all dark:text-gray-300 text-gray-700 shadow-sm"
                    />
                  </div>

                  {/* Maintenance Mode */}
                  <div className="flex items-center justify-between py-10">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Maintenance Mode</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Temporarily restrict access for maintenance</p>
                    </div>
                    <button 
                      onClick={() => setIsMaintenanceMode(!isMaintenanceMode)}
                      className={`w-[52px] h-[28px] rounded-full relative transition-all duration-300 ${
                        isMaintenanceMode ? 'bg-[#5D5FEF]' : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}
                    >
                      <motion.div 
                        animate={{ x: isMaintenanceMode ? 26 : 3 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'Security' && (
              <motion.div
                key="security"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-0"
              >
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-12">Security Settings</h3>
                
                <div className="space-y-0 max-w-full">
                  {/* 2FA */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Two-Factor Authentication</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Require Two Factor While login</p>
                    </div>
                    <button 
                      onClick={() => setSecuritySettings({...securitySettings, twoFactor: !securitySettings.twoFactor})}
                      className={`w-[52px] h-[28px] rounded-full relative transition-all duration-300 ${
                        securitySettings.twoFactor ? 'bg-[#5D5FEF]' : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}
                    >
                      <motion.div 
                        animate={{ x: securitySettings.twoFactor ? 26 : 3 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>

                  {/* SSO */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Single Sign-On (SSO)</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Enable SAML 2.0 / OAuth SSO integration</p>
                    </div>
                    <button 
                      onClick={() => setSecuritySettings({...securitySettings, sso: !securitySettings.sso})}
                      className={`w-[52px] h-[28px] rounded-full relative transition-all duration-300 ${
                        securitySettings.sso ? 'bg-[#5D5FEF]' : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}
                    >
                      <motion.div 
                        animate={{ x: securitySettings.sso ? 26 : 3 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>

                  {/* Session Timeout */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Session Timeout</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Auto-logout after inactivity (hours)</p>
                    </div>
                    <input 
                      type="text" 
                      value={securitySettings.sessionTimeout}
                      onChange={(e) => setSecuritySettings({...securitySettings, sessionTimeout: e.target.value})}
                      className="w-[80px] px-4 py-2.5 bg-white dark:bg-gray-800/20 border border-gray-100 dark:border-gray-800 rounded-[12px] text-sm outline-none transition-all dark:text-gray-300 text-gray-700 text-center shadow-sm"
                    />
                  </div>

                  {/* Audit Logging */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Audit Logging</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Log all user actions for compliance</p>
                    </div>
                    <button 
                      onClick={() => setSecuritySettings({...securitySettings, auditLogging: !securitySettings.auditLogging})}
                      className={`w-[52px] h-[28px] rounded-full relative transition-all duration-300 ${
                        securitySettings.auditLogging ? 'bg-[#5D5FEF]' : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}
                    >
                      <motion.div 
                        animate={{ x: securitySettings.auditLogging ? 26 : 3 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>

                  {/* IP Whitelist */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">IP Whitelist</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Restrict access to approved IP ranges</p>
                    </div>
                    <button 
                      onClick={() => setSecuritySettings({...securitySettings, ipWhitelist: !securitySettings.ipWhitelist})}
                      className={`w-[52px] h-[28px] rounded-full relative transition-all duration-300 ${
                        securitySettings.ipWhitelist ? 'bg-[#5D5FEF]' : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}
                    >
                      <motion.div 
                        animate={{ x: securitySettings.ipWhitelist ? 26 : 3 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>

                  {/* API Secret Key */}
                  <div className="flex items-center justify-between py-10">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">API Secret Key</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">System-level API key for integrations</p>
                    </div>
                    <div className="relative flex items-center gap-3">
                      <div className="relative w-[340px]">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                          <Shield size={16} />
                        </div>
                        <input 
                          type={showApiKey ? "text" : "password"}
                          value={securitySettings.apiSecret}
                          className="w-full pl-10 pr-24 py-3 bg-white dark:bg-gray-800/20 border border-gray-100 dark:border-gray-800 rounded-[12px] text-sm outline-none transition-all dark:text-gray-300 text-gray-700 shadow-sm font-mono tracking-widest"
                          readOnly
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                          <button 
                            onClick={() => setShowApiKey(!showApiKey)}
                            className="text-gray-400 hover:text-blue-500 transition-colors p-1"
                          >
                            {showApiKey ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                          <button className="text-gray-400 hover:text-blue-500 transition-colors p-1">
                            <RefreshCw size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'Notifications' && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-0"
              >
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-12">Notification Preferences</h3>
                
                <div className="space-y-0 max-w-full">
                  {/* Email Alerts */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Email Alerts</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Send email notifications for critical events</p>
                    </div>
                    <button 
                      onClick={() => setNotificationSettings({...notificationSettings, emailAlerts: !notificationSettings.emailAlerts})}
                      className={`w-[52px] h-[28px] rounded-full relative transition-all duration-300 ${
                        notificationSettings.emailAlerts ? 'bg-[#5D5FEF]' : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}
                    >
                      <motion.div 
                        animate={{ x: notificationSettings.emailAlerts ? 26 : 3 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>

                  {/* SLA Breach */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">SLA Breach Alerts</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Notify when SLA deadlines are approaching or breached</p>
                    </div>
                    <button 
                      onClick={() => setNotificationSettings({...notificationSettings, slaBreach: !notificationSettings.slaBreach})}
                      className={`w-[52px] h-[28px] rounded-full relative transition-all duration-300 ${
                        notificationSettings.slaBreach ? 'bg-[#5D5FEF]' : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}
                    >
                      <motion.div 
                        animate={{ x: notificationSettings.slaBreach ? 26 : 3 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>

                  {/* AI Anomaly */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">AI Anomaly Alerts</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Receive AI-detected anomaly notifications</p>
                    </div>
                    <button 
                      onClick={() => setNotificationSettings({...notificationSettings, aiAnomaly: !notificationSettings.aiAnomaly})}
                      className={`w-[52px] h-[28px] rounded-full relative transition-all duration-300 ${
                        notificationSettings.aiAnomaly ? 'bg-[#5D5FEF]' : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}
                    >
                      <motion.div 
                        animate={{ x: notificationSettings.aiAnomaly ? 26 : 3 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>

                  {/* Weekly Summary */}
                  <div className="flex items-center justify-between py-10">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Weekly Summary Report</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Automated weekly platform health report</p>
                    </div>
                    <button 
                      onClick={() => setNotificationSettings({...notificationSettings, weeklySummary: !notificationSettings.weeklySummary})}
                      className={`w-[52px] h-[28px] rounded-full relative transition-all duration-300 ${
                        notificationSettings.weeklySummary ? 'bg-[#5D5FEF]' : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}
                    >
                      <motion.div 
                        animate={{ x: notificationSettings.weeklySummary ? 26 : 3 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'Integrations' && (
              <motion.div
                key="integrations"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-0"
              >
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-12">Integration Settings</h3>
                
                <div className="space-y-0 max-w-full">
                  {/* Auto-Retry */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Auto-Retry Failed Calls</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Automatically retry failed API calls with backoff</p>
                    </div>
                    <button 
                      onClick={() => setIntegrationSettings({...integrationSettings, autoRetry: !integrationSettings.autoRetry})}
                      className={`w-[52px] h-[28px] rounded-full relative transition-all duration-300 ${
                        integrationSettings.autoRetry ? 'bg-[#5D5FEF]' : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}
                    >
                      <motion.div 
                        animate={{ x: integrationSettings.autoRetry ? 26 : 3 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>

                  {/* Debug Mode */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Debug Mode</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Enable verbose logging for all integrations</p>
                    </div>
                    <button 
                      onClick={() => setIntegrationSettings({...integrationSettings, debugMode: !integrationSettings.debugMode})}
                      className={`w-[52px] h-[28px] rounded-full relative transition-all duration-300 ${
                        integrationSettings.debugMode ? 'bg-[#5D5FEF]' : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}
                    >
                      <motion.div 
                        animate={{ x: integrationSettings.debugMode ? 26 : 3 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>

                  {/* Service Integrations */}
                  {integrationSettings.services.map((service, index) => (
                    <div 
                      key={service.name} 
                      className={`flex items-center justify-between py-10 ${index !== integrationSettings.services.length - 1 ? 'border-b border-gray-50 dark:border-gray-800/50' : ''}`}
                    >
                      <div className="flex flex-col gap-1">
                        <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">{service.name}</h4>
                        <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Third-party integration</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                          service.color === 'green' ? 'bg-green-50 text-green-500 dark:bg-green-500/10' :
                          service.color === 'orange' ? 'bg-orange-50 text-orange-500 dark:bg-orange-500/10' :
                          'bg-gray-50 text-gray-500 dark:bg-gray-500/10'
                        }`}>
                          {service.status}
                        </span>
                        <button className="px-4 py-2 border border-gray-100 dark:border-gray-800 rounded-xl text-[12px] font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-sm">
                          Configure
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'Storage' && (
              <motion.div
                key="storage"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-0"
              >
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-12">Data & Storage</h3>
                
                <div className="space-y-0 max-w-full">
                  {/* Retention Period */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Data Retention Period</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">How long to keep execution logs and audit data (days)</p>
                    </div>
                    <input 
                      type="text" 
                      value={storageSettings.retention}
                      onChange={(e) => setStorageSettings({...storageSettings, retention: e.target.value})}
                      className="w-[110px] px-4 py-2.5 bg-white dark:bg-gray-800/20 border border-gray-100 dark:border-gray-800 rounded-[12px] text-sm outline-none transition-all dark:text-gray-300 text-gray-700 text-center shadow-sm"
                    />
                  </div>

                  {/* Backup Frequency */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Backup Frequency</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">How often to create full data backups</p>
                    </div>
                      <div className="relative w-[180px]">
                        <select 
                          value={storageSettings.backupFrequency}
                          onChange={(e) => setStorageSettings({...storageSettings, backupFrequency: e.target.value})}
                  
  style={{ colorScheme: "dark" }}
  className="w-full appearance-none px-5 py-2.5
    bg-white dark:bg-[#1E293B]
    border border-[#5D5FEF]
    rounded-2xl
    text-gray-700 dark:text-white
    dark:[color-scheme:dark]
    pr-10 cursor-pointer
    focus:ring-2 focus:ring-[#5D5FEF]
    shadow-sm"
>
                        
                          <option>Daily</option>
                          <option>Hourly</option>
                          <option>Weekly</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-800 dark:text-gray-200 pointer-events-none" size={20} strokeWidth={3} />
                      </div>
                  </div>

                  {/* Data Compression */}
                  <div className="flex items-center justify-between py-10 mb-10">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">Data Compression</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Compress stored logs to reduce storage usage</p>
                    </div>
                    <button 
                      onClick={() => setStorageSettings({...storageSettings, compression: !storageSettings.compression})}
                      className={`w-[52px] h-[28px] rounded-full relative transition-all duration-300 ${
                        storageSettings.compression ? 'bg-[#5D5FEF]' : 'bg-[#E5E7EB] dark:bg-gray-700'
                      }`}
                    >
                      <motion.div 
                        animate={{ x: storageSettings.compression ? 26 : 3 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>

                  {/* Storage Usage Visualization */}
                  <div className="bg-gray-50/50 dark:bg-gray-800/20 rounded-[20px] p-8">
                    <h4 className="text-gray-600 dark:text-gray-300 font-bold mb-8">Storage Usage</h4>
                    <div className="space-y-8">
                      {storageSettings.usage.map((item) => (
                        <div key={item.label} className="space-y-3">
                          <div className="flex justify-between items-center text-[13px] font-bold">
                            <span className="text-gray-500 dark:text-gray-400">{item.label}</span>
                            <span className="text-gray-600 dark:text-gray-200">{item.current} GB / {item.total} GB</span>
                          </div>
                          <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${(item.current / item.total) * 100}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className={`h-full rounded-full ${item.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'Email' && (
              <motion.div
                key="email"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-0"
              >
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-12">Email Configuration</h3>
                
                <div className="space-y-0 max-w-full">
                  {/* SMTP Host */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">SMTP Host</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Outgoing mail server hostname</p>
                    </div>
                    <input 
                      type="text" 
                      value={emailSettings.smtpHost}
                      onChange={(e) => setEmailSettings({...emailSettings, smtpHost: e.target.value})}
                      className="w-[260px] px-4 py-2.5 bg-white dark:bg-gray-800/20 border border-gray-100 dark:border-gray-800 rounded-[12px] text-sm outline-none transition-all dark:text-gray-300 text-gray-700 shadow-sm"
                    />
                  </div>

                  {/* SMTP Port */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">SMTP Port</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Port for SMTP connection (587 for TLS)</p>
                    </div>
                    <input 
                      type="text" 
                      value={emailSettings.smtpPort}
                      onChange={(e) => setEmailSettings({...emailSettings, smtpPort: e.target.value})}
                      className="w-[110px] px-4 py-2.5 bg-white dark:bg-gray-800/20 border border-gray-100 dark:border-gray-800 rounded-[12px] text-sm outline-none transition-all dark:text-gray-300 text-gray-700 text-center shadow-sm"
                    />
                  </div>

                  {/* From Email */}
                  <div className="flex items-center justify-between py-10 border-b border-gray-50 dark:border-gray-800/50">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-100 text-[15px]">From Email Address</h4>
                      <p className="text-[13px] text-gray-400 dark:text-gray-500 font-medium tracking-tight leading-none">Sender address for all system emails</p>
                    </div>
                    <input 
                      type="text" 
                      value={emailSettings.fromAddress}
                      onChange={(e) => setEmailSettings({...emailSettings, fromAddress: e.target.value})}
                      className="w-[260px] px-4 py-2.5 bg-white dark:bg-gray-800/20 border border-gray-100 dark:border-gray-800 rounded-[12px] text-sm outline-none transition-all dark:text-gray-300 text-gray-700 shadow-sm"
                    />
                  </div>

                  {/* Send Test Email Action */}
                  <div className="pt-10">
                    <button className="flex items-center gap-3 text-[#5D5FEF] hover:text-[#4D4FDF] font-bold transition-all p-2 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20">
                      <div className="w-8 h-8 flex items-center justify-center rounded-lg border border-blue-100 dark:border-blue-900/30">
                        <Mail size={16} />
                      </div>
                      <span className="text-[15px]">Send Test Email</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab !== 'General' && activeTab !== 'Security' && activeTab !== 'Notifications' && activeTab !== 'Integrations' && activeTab !== 'Storage' && activeTab !== 'Email' && (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full text-center py-20"
              >
                <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-4">
                  <Settings size={40} className="text-gray-300 dark:text-gray-600 animate-spin-slow" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{activeTab} Settings</h3>
                <p className="text-sm text-gray-400 mt-1">Content for {activeTab.toLowerCase()} settings will appear here.</p>
              </motion.div>
            )}
          </AnimatePresence>
         </motion.div>
      </div>
    </motion.div>
  );
};

export default AdminSettings;
