import React from 'react';
import { Card, CardContent, Typography, Chip, Box, IconButton, Divider } from '@mui/material';
import { Delete, Edit, CalendarToday, Bookmark, BookmarkBorder } from '@mui/icons-material';
import dayjs from 'dayjs';

const DiaryCard = ({ entry, onDelete, onEdit, onToggleFavorite }) => {
  // 格式化日期
  const formattedDate = dayjs(entry.date).format('YYYY年MM月DD日 HH:mm');
  const weekDay = dayjs(entry.date).format('dddd');
  
  // 获取星期对应的中文名称
  const getChineseWeekday = (day) => {
    const weekdays = { 'Monday': '周一', 'Tuesday': '周二', 'Wednesday': '周三', 'Thursday': '周四', 'Friday': '周五', 'Saturday': '周六', 'Sunday': '周日' };
    return weekdays[day] || day;
  };

  return (
    <Card 
      sx={{
        marginBottom: 2,
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)'
        },
        borderLeft: entry.highlighted ? '4px solid #3b82f6' : '4px solid transparent'
      }}
    >
      {/* 卡片头部 - 日期和操作按钮 */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CalendarToday size={16} sx={{ color: 'text.secondary' }} />
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {formattedDate} {getChineseWeekday(weekDay)}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton 
            size="small" 
            onClick={onToggleFavorite} 
            sx={{ color: entry.highlighted ? '#f59e0b' : 'text.secondary' }}
            aria-label={entry.highlighted ? '取消收藏' : '收藏'}
          >
            {entry.highlighted ? <Bookmark size={18} /> : <BookmarkBorder size={18} />}
          </IconButton>
          <IconButton 
            size="small" 
            onClick={onEdit} 
            sx={{ color: 'text.secondary' }}
            aria-label="编辑"
          >
            <Edit size={18} />
          </IconButton>
          <IconButton 
            size="small" 
            onClick={onDelete} 
            sx={{ color: 'text.secondary' }}
            aria-label="删除"
          >
            <Delete size={18} />
          </IconButton>
        </Box>
      </Box>
      
      <Divider />
      
      {/* 卡片内容 */}
      <CardContent sx={{ padding: '16px' }}>
        {/* 日记标题 */}
        <Typography variant="subtitle1" sx={{ fontWeight: 600, marginBottom: 1.5 }}>
          {entry.title}
        </Typography>
        
        {/* 日记内容 */}
        <Typography variant="body2" sx={{ color: 'text.primary', lineHeight: 1.6, marginBottom: 2 }}>
          {entry.content}
        </Typography>
        
        {/* 优势标签 */}
        {entry.tags && entry.tags.length > 0 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {entry.tags.map((tag, index) => (
              <Chip
                key={index}
                label={tag}
                size="small"
                sx={{
                  backgroundColor: '#eff6ff',
                  color: '#2563eb',
                  '&:hover': { backgroundColor: '#dbeafe' }
                }}
              />
            ))}
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default DiaryCard;