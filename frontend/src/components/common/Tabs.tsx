import React, { createContext, useContext, useState, ReactNode } from 'react';
import styles from './Tabs.module.css';

interface TabsContextType {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

const TabsContext = createContext<TabsContextType | undefined>(undefined);

// 💡 INTERVIEW: The Compound Component pattern allows a parent component to implicitly
// share state with its specific children without passing props explicitly down the tree.
export const Tabs = ({ children, defaultActiveTab }: { children: ReactNode, defaultActiveTab: string }) => {
  const [activeTab, setActiveTab] = useState(defaultActiveTab);

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className={styles.tabs}>{children}</div>
    </TabsContext.Provider>
  );
};

Tabs.List = ({ children }: { children: ReactNode }) => {
  return <div className={styles.list}>{children}</div>;
};

Tabs.Tab = ({ id, children }: { id: string, children: ReactNode }) => {
  const context = useContext(TabsContext);
  if (!context) throw new Error('Tabs.Tab must be inside Tabs');
  
  const isActive = context.activeTab === id;
  
  return (
    <button 
      className={`${styles.tab} ${isActive ? styles.active : ''}`}
      onClick={() => context.setActiveTab(id)}
    >
      {children}
    </button>
  );
};

Tabs.Panel = ({ id, children }: { id: string, children: ReactNode }) => {
  const context = useContext(TabsContext);
  if (!context) throw new Error('Tabs.Panel must be inside Tabs');
  
  if (context.activeTab !== id) return null;
  
  return <div className={styles.panel}>{children}</div>;
};
