import React, { useState, useEffect } from 'react';
import { Box, Typography, TextField, Button, AppBar, Toolbar, IconButton } from '@mui/material';
import { ArrowBack, Check } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useDiary } from '../context/DiaryContext';
import StrengthTags from '../components/StrengthTags';
import VoiceInputButton from '../components/VoiceInputButton';

const EditDiaryPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { updateDiaryEntry, getAllEntries } = useDiary();
  
  // 状态管理
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [highlighted, setHighlighted] = useState(false);
  const [entry, setEntry] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 处理语音输入结果
  const handleVoiceInput = (transcript, targetField) => {
    if (targetField === 'title') {
      setTitle(prevTitle => prevTitle + transcript);
    } else if (targetField === 'content') {
      setContent(prevContent => prevContent + transcript);
    }
  };

  // 加载日记数据
  useEffect(() => {
    const loadEntry = () => {
      try {
        const entries = getAllEntries();
        const foundEntry = entries.find(e => e.id === parseInt(id));
        
        if (foundEntry) {
          setEntry(foundEntry);
          setTitle(foundEntry.title);
          setContent(foundEntry.content);
          setSelectedTags(foundEntry.tags || []);
          setHighlighted(foundEntry.highlighted || false);
        } else {
          alert('未找到该日记');
          navigate('/');
        }
      } catch (error) {
        console.error('加载日记失败:', error);
        alert('加载失败，请重试');
        navigate('/');
      } finally {
        setIsLoading(false);
      }
    };

    loadEntry();
  }, [id, navigate, getAllEntries]);

  // 处理表单提交
  const handleSubmit = async () => {
    // 表单验证
    if (!title.trim()) {
      alert('请输入日记标题');
      return;
    }
    
    if (!content.trim()) {
      alert('请输入日记内容');
      return;
    }

    if (!entry) return;

    setIsSubmitting(true);
    try {
      // 更新日记
      updateDiaryEntry(entry.id, {
        title: title.trim(),
        content: content.trim(),
        tags: selectedTags,
        highlighted: highlighted
      });
      
      // 返回主页
      navigate('/');
    } catch (error) {
      console.error('保存日记失败:', error);
      alert('保存失败，请重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 处理返回
  const handleBack = () => {
    // 检查是否有未保存的更改
    const hasChanges = 
      title !== entry?.title || 
      content !== entry?.content || 
      JSON.stringify(selectedTags) !== JSON.stringify(entry?.tags || []) ||
      highlighted !== entry?.highlighted;
    
    if (hasChanges) {
      if (window.confirm('确定要放弃当前编辑的内容吗？')) {
        navigate('/');
      }
    } else {
      navigate('/');
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Typography variant="h6">加载中...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f9fafb' }}>
      {/* 顶部导航栏 */}
      <AppBar position="static" sx={{ backgroundColor: '#ffffff', color: '#1e40af', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <Toolbar sx={{ minHeight: 56, paddingX: 2 }}>
          <IconButton edge="start" color="inherit" onClick={handleBack} aria-label="返回">
            <ArrowBack size={20} />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, textAlign: 'center', fontWeight: 600, fontSize: '18px' }}>
            编辑优势日记
          </Typography>
          <Button
            variant="text"
            color="primary"
            onClick={handleSubmit}
            disabled={isSubmitting || !title.trim() || !content.trim()}
            startIcon={<Check size={18} />}
            sx={{
              fontWeight: 600,
              minWidth: 'unset',
              color: !title.trim() || !content.trim() ? '#94a3b8' : '#1e40af'
            }}
          >
            保存
          </Button>
        </Toolbar>
      </AppBar>

      {/* 表单内容 */}
      <Box sx={{ flexGrow: 1, padding: 2, maxWidth: '500px', margin: '0 auto', width: '100%' }}>
        {/* 标题输入框和语音输入按钮 */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, marginBottom: 2 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="输入日记标题..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            multiline
            rows={1}
            maxRows={3}
            sx={{
              '& .MuiOutlinedInput-root': {
                '& fieldset': {
                  borderColor: 'transparent',
                },
                '&:hover fieldset': {
                  borderColor: 'transparent',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#3b82f6',
                },
              },
              '& .MuiInputBase-input': {
                fontSize: '20px',
                fontWeight: 600,
                padding: '12px 0',
              },
            }}
          />
          <VoiceInputButton onTextChange={handleVoiceInput} targetField="title" />
        </Box>

        {/* 内容输入框和语音输入按钮 */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, marginBottom: 2 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="描述你发现的优势..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            multiline
            rows={8}
            maxRows={15}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
                '& fieldset': {
                  borderColor: '#e2e8f0',
                },
                '&:hover fieldset': {
                  borderColor: '#cbd5e1',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#3b82f6',
                },
              },
              '& .MuiInputBase-input': {
                fontSize: '16px',
                lineHeight: 1.6,
                padding: '12px',
              },
            }}
          />
          <VoiceInputButton onTextChange={handleVoiceInput} targetField="content" />
        </Box>

        {/* 优势标签选择 */}
        <StrengthTags
          selectedTags={selectedTags}
          onTagsChange={setSelectedTags}
        />

        {/* 收藏选项 */}
        <Box sx={{ marginTop: 4, padding: 2, border: '1px solid #e2e8f0', borderRadius: '8px' }}>
          <Button
            fullWidth
            variant={highlighted ? "contained" : "outlined"}
            onClick={() => setHighlighted(!highlighted)}
            sx={{
              justifyContent: 'flex-start',
              textTransform: 'none',
              backgroundColor: highlighted ? '#fef3c7' : 'transparent',
              color: highlighted ? '#92400e' : '#64748b',
              borderColor: highlighted ? '#fbbf24' : '#e2e8f0',
              '&:hover': {
                backgroundColor: highlighted ? '#fde68a' : 'rgba(226, 232, 240, 0.3)',
                borderColor: highlighted ? '#f59e0b' : '#cbd5e1',
              }
            }}
          >
            {highlighted ? '⭐ 已收藏' : '☆ 收藏这篇日记'}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default EditDiaryPage;