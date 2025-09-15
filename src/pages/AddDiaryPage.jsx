import React, { useState } from 'react';
import { Box, Typography, TextField, Button, AppBar, Toolbar, IconButton } from '@mui/material';
import { ArrowBack, Check } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useDiary } from '../context/DiaryContext';
import StrengthTags from '../components/StrengthTags';
import VoiceInputButton from '../components/VoiceInputButton';

const AddDiaryPage = () => {
  const navigate = useNavigate();
  const { addDiaryEntry } = useDiary();
  
  // 状态管理
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 处理语音输入结果
  const handleVoiceInput = (transcript, targetField) => {
    if (targetField === 'title') {
      setTitle(prevTitle => prevTitle + transcript);
    } else if (targetField === 'content') {
      setContent(prevContent => prevContent + transcript);
    }
  };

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

    setIsSubmitting(true);
    try {
      // 添加新日记
      addDiaryEntry({
        title: title.trim(),
        content: content.trim(),
        tags: selectedTags,
        highlighted: false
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
    // 检查是否有未保存的内容
    if (title.trim() || content.trim() || selectedTags.length > 0) {
      if (window.confirm('确定要放弃当前编辑的内容吗？')) {
        navigate('/');
      }
    } else {
      navigate('/');
    }
  };

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f9fafb' }}>
      {/* 顶部导航栏 */}
      <AppBar position="static" sx={{ backgroundColor: '#ffffff', color: '#1e40af', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <Toolbar sx={{ minHeight: 56, paddingX: 2 }}>
          <IconButton edge="start" color="inherit" onClick={handleBack} aria-label="返回">
            <ArrowBack size={20} />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, textAlign: 'center', fontWeight: 600, fontSize: '18px' }}>
            添加优势日记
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
            完成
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
            placeholder="今天发生了什么让你感到自豪的事情？你发现了自己哪些优势？"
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

        {/* 提示信息 */}
        <Box sx={{ marginTop: 4, padding: 2, backgroundColor: '#eff6ff', borderRadius: '8px' }}>
          <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.6 }}>
            💡 <strong>记录提示：</strong>专注于记录具体事件，描述你做了什么，以及它体现了你的哪些优势。
            例如："今天我主动帮助了同事解决技术问题，这体现了我的团队合作和乐于助人的优势。"
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default AddDiaryPage;