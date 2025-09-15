import { createContext, useContext, useState, useEffect } from 'react';
import mockDiaryEntries from '../utils/mockData';

// 创建日记Context
const DiaryContext = createContext();

// 自定义Hook用于使用日记Context
export const useDiary = () => useContext(DiaryContext);

// 日记Provider组件
export const DiaryProvider = ({ children }) => {
  // 从localStorage加载日记数据，首次加载时使用mock数据
  const [diaryEntries, setDiaryEntries] = useState(() => {
    const savedEntries = localStorage.getItem('diaryEntries');
    // 如果没有保存的数据，使用mock数据
    if (!savedEntries) {
      localStorage.setItem('diaryEntries', JSON.stringify(mockDiaryEntries));
      return mockDiaryEntries;
    }
    return JSON.parse(savedEntries);
  });

  // 监听日记数据变化，保存到localStorage
  useEffect(() => {
    localStorage.setItem('diaryEntries', JSON.stringify(diaryEntries));
  }, [diaryEntries]);

  // 添加新的日记条目
  const addDiaryEntry = (entry) => {
    const newEntry = {
      id: Date.now(),
      date: new Date().toISOString(),
      ...entry
    };
    setDiaryEntries([...diaryEntries, newEntry]);
  };

  // 删除日记条目
  const deleteDiaryEntry = (id) => {
    setDiaryEntries(diaryEntries.filter(entry => entry.id !== id));
  };

  // 更新日记条目
  const updateDiaryEntry = (id, updatedEntry) => {
    setDiaryEntries(
      diaryEntries.map(entry => 
        entry.id === id ? { ...entry, ...updatedEntry } : entry
      )
    );
  };

  // 根据日期获取日记条目
  const getEntriesByDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return diaryEntries.filter(
      entry => entry.date.split('T')[0] === dateStr
    );
  };

  // 获取所有日记条目
  const getAllEntries = () => {
    return [...diaryEntries].sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  // Context的值
  const contextValue = {
    diaryEntries,
    addDiaryEntry,
    deleteDiaryEntry,
    updateDiaryEntry,
    getEntriesByDate,
    getAllEntries
  };

  return (
    <DiaryContext.Provider value={contextValue}>
      {children}
    </DiaryContext.Provider>
  );
};