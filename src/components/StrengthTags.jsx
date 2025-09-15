import React, { useState } from 'react';
import { Chip, Box, Typography, TextField, Paper } from '@mui/material';

// 预设的优势标签列表
const strengthCategories = {
  思维类: ['分析能力', '创造性思维', '批判性思维', '解决问题能力', '战略思维'],
  情感类: ['同理心', '乐观', '韧性', '自我调节', '情感表达'],
  人际类: ['沟通能力', '团队合作', '领导力', '倾听能力', '冲突解决'],
  行动类: ['执行力', '目标导向', '坚持', '适应力', '主动性'],
  其他: ['学习能力', '好奇心', '正直', '幽默感', '专注力']
};

const StrengthTags = ({ selectedTags, onTagsChange }) => {
  // 状态管理
  const [showAllTags, setShowAllTags] = useState(false);
  const [customTag, setCustomTag] = useState('');

  // 切换标签选择状态
  const handleTagToggle = (tag) => {
    if (selectedTags.includes(tag)) {
      onTagsChange(selectedTags.filter(t => t !== tag));
    } else {
      onTagsChange([...selectedTags, tag]);
    }
  };

  // 添加自定义标签
  const handleAddCustomTag = () => {
    if (customTag.trim() && !selectedTags.includes(customTag.trim())) {
      onTagsChange([...selectedTags, customTag.trim()]);
      setCustomTag('');
    }
  };

  // 按类别显示标签
  const displayTags = showAllTags ? strengthCategories : {
    思维类: strengthCategories['思维类'].slice(0, 3),
    情感类: strengthCategories['情感类'].slice(0, 3),
    人际类: strengthCategories['人际类'].slice(0, 3),
    行动类: strengthCategories['行动类'].slice(0, 3),
    其他: strengthCategories['其他'].slice(0, 3)
  };

  return (
    <Paper elevation={0} sx={{ p: 2, borderRadius: 2, backgroundColor: 'transparent' }}>
      <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 500 }}>
        选择体现的优势 (可多选)
      </Typography>
      
      {/* 已选标签显示 - 使用更紧凑的布局 */}
      {selectedTags.length > 0 && (
        <Box sx={{ mb: 1.5, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {selectedTags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              color="primary"
              onDelete={() => handleTagToggle(tag)}
              size="small"
              sx={{
                backgroundColor: '#3b82f6',
                '&:hover': { backgroundColor: '#2563eb' },
                '& .MuiChip-deleteIcon': {
                  color: 'rgba(255, 255, 255, 0.8)'
                }
              }}
            />
          ))}
        </Box>
      )}

      {/* 标签分类显示 - 使用紧凑的网格布局 */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 1.5, mb: 1.5 }}>
        {Object.entries(displayTags).map(([category, tags]) => (
          <Box key={category} sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              {category}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              {tags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  variant={selectedTags.includes(tag) ? "filled" : "outlined"}
                  onClick={() => handleTagToggle(tag)}
                  color={selectedTags.includes(tag) ? "primary" : "default"}
                  size="small"
                  sx={{
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    '&:hover': { 
                      backgroundColor: 'rgba(59, 130, 246, 0.1)',
                      transform: 'translateY(-1px)' 
                    },
                    '&.MuiChip-outlined': {
                      borderColor: 'rgba(0, 0, 0, 0.12)',
                      '&:hover': {
                        borderColor: '#3b82f6',
                      }
                    }
                  }}
                />
              ))}
            </Box>
          </Box>
        ))}
      </Box>

      {/* 显示更多/收起按钮 - 放在左侧节省空间 */}
      {!showAllTags && (
        <Box sx={{ mb: 1, textAlign: 'left' }}>
          <Chip
            label="显示更多标签"
            onClick={() => setShowAllTags(true)}
            variant="outlined"
            size="small"
            sx={{ cursor: 'pointer', '&:hover': { borderColor: '#3b82f6' } }}
          />
        </Box>
      )}

      {/* 自定义标签输入 - 使用MUI的TextField保持风格一致 */}
      <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
        <TextField
          size="small"
          fullWidth
          value={customTag}
          onChange={(e) => setCustomTag(e.target.value)}
          placeholder="添加自定义优势标签..."
          onKeyPress={(e) => e.key === 'Enter' && handleAddCustomTag()}
          variant="outlined"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 1,
            }
          }}
        />
        <Chip
          label="添加"
          onClick={handleAddCustomTag}
          color="primary"
          disabled={!customTag.trim()}
          size="small"
          sx={{ cursor: 'pointer', minWidth: '60px' }}
        />
      </Box>
    </Paper>
  );
};

export default StrengthTags;