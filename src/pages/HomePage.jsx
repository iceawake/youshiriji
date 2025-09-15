import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Fab, Dialog, DialogActions, DialogContent, DialogTitle, CircularProgress } from '@mui/material';
import { Add, Refresh, Star, List } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import DiaryCard from '../components/DiaryCard';
import { useDiary } from '../context/DiaryContext';

const HomePage = () => {
  const navigate = useNavigate();
  const { getAllEntries, deleteDiaryEntry, updateDiaryEntry } = useDiary();
  
  // 状态管理
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedView, setSelectedView] = useState('all'); // 'all', 'favorites'
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [entryToDelete, setEntryToDelete] = useState(null);

  // 加载日记数据
  useEffect(() => {
    const loadEntries = () => {
      setLoading(true);
      try {
        const allEntries = getAllEntries();
        if (selectedView === 'favorites') {
          setEntries(allEntries.filter(entry => entry.highlighted));
        } else {
          setEntries(allEntries);
        }
      } catch (error) {
        console.error('加载日记失败:', error);
      } finally {
        setLoading(false);
      }
    };

    loadEntries();
  }, [getAllEntries, selectedView]);

  // 处理添加新日记
  const handleAddDiary = () => {
    navigate('/add');
  };

  // 处理编辑日记
  const handleEditDiary = (entry) => {
    navigate(`/edit/${entry.id}`);
  };

  // 打开删除确认对话框
  const handleOpenDeleteDialog = (entry) => {
    setEntryToDelete(entry);
    setDeleteDialogOpen(true);
  };

  // 确认删除日记
  const handleConfirmDelete = () => {
    if (entryToDelete) {
      deleteDiaryEntry(entryToDelete.id);
      setDeleteDialogOpen(false);
      setEntryToDelete(null);
    }
  };

  // 切换收藏状态
  const handleToggleFavorite = (entry) => {
    updateDiaryEntry(entry.id, {
      highlighted: !entry.highlighted
    });
  };

  // 渲染内容
  return (
    <Box sx={{ padding: 2, height: '100vh', display: 'flex', flexDirection: 'column', maxWidth: '500px', margin: '0 auto' }}>
      {/* 顶部标题和过滤选项 */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e40af' }}>
          优势日记
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant={selectedView === 'all' ? 'contained' : 'text'}
            size="small"
            startIcon={<List size={16} />}
            onClick={() => setSelectedView('all')}
            sx={{
              minWidth: 'unset',
              padding: '6px 12px',
              backgroundColor: selectedView === 'all' ? '#3b82f6' : 'transparent',
              '&:hover': {
                backgroundColor: selectedView === 'all' ? '#2563eb' : 'rgba(59, 130, 246, 0.1)'
              }
            }}
          >
            全部
          </Button>
          <Button
            variant={selectedView === 'favorites' ? 'contained' : 'text'}
            size="small"
            startIcon={<Star size={16} />}
            onClick={() => setSelectedView('favorites')}
            sx={{
              minWidth: 'unset',
              padding: '6px 12px',
              backgroundColor: selectedView === 'favorites' ? '#3b82f6' : 'transparent',
              '&:hover': {
                backgroundColor: selectedView === 'favorites' ? '#2563eb' : 'rgba(59, 130, 246, 0.1)'
              }
            }}
          >
            收藏
          </Button>
        </Box>
      </Box>

      {/* 加载指示器 */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
          <CircularProgress size={40} sx={{ color: '#3b82f6' }} />
        </Box>
      ) : entries.length === 0 ? (
        // 空状态提示
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <Typography variant="subtitle1" sx={{ marginBottom: 2, color: 'text.secondary' }}>
            {selectedView === 'favorites' ? '您还没有收藏的日记' : '开始记录您的优势日记吧'}
          </Typography>
          {selectedView === 'favorites' && (
            <Button 
              variant="outlined" 
              onClick={() => setSelectedView('all')}
              sx={{ marginBottom: 4 }}
            >
              查看所有日记
            </Button>
          )}
          <Calendar size={64} sx={{ color: 'rgba(0, 0, 0, 0.1)', marginBottom: 2 }} />
          <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: '250px' }}>
            记录您发现自己优势的时刻，
            这将帮助您更好地了解自己，
            发挥潜能
          </Typography>
        </Box>
      ) : (
        // 日记列表
        <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
          {entries.map((entry) => (
            <DiaryCard
              key={entry.id}
              entry={entry}
              onEdit={() => handleEditDiary(entry)}
              onDelete={() => handleOpenDeleteDialog(entry)}
              onToggleFavorite={() => handleToggleFavorite(entry)}
            />
          ))}
        </Box>
      )}

      {/* 添加新日记的悬浮按钮 */}
      <Box sx={{ position: 'absolute', right: 16, bottom: 16, maxWidth: '500px', width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
        <Fab
          color="primary"
          aria-label="添加"
          onClick={handleAddDiary}
          sx={{
            backgroundColor: '#3b82f6',
            '&:hover': {
              backgroundColor: '#2563eb'
            },
            boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)'
          }}
        >
          <Add size={20} />
        </Fab>
      </Box>

      {/* 删除确认对话框 */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 600 }}>确认删除</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            确定要删除这篇日记吗？此操作无法撤销。
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)} variant="outlined">
            取消
          </Button>
          <Button onClick={handleConfirmDelete} variant="contained" color="error">
            删除
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HomePage;