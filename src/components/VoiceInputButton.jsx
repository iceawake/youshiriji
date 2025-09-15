import { useState } from 'react';
import { IconButton, Tooltip, Snackbar, Alert } from '@mui/material';
import { Mic, MicOff } from '@mui/icons-material';

const VoiceInputButton = ({ onTextChange, targetField }) => {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('info');

  // 初始化语音识别API
  const initRecognition = () => {
    // 检查浏览器是否支持语音识别
    if ('webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      // 配置识别参数
      recognitionInstance.continuous = true; // 持续识别
      recognitionInstance.interimResults = true; // 返回中间结果
      recognitionInstance.lang = 'zh-CN'; // 设置中文识别
      
      // 识别开始事件
      recognitionInstance.onstart = () => {
        showSnackbar('开始聆听...', 'info');
      };
      
      // 接收到结果事件
      recognitionInstance.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          // 获取当前结果，无论是中间结果还是最终结果
          const result = event.results[i][0].transcript;
          transcript += result;
        }
        
        if (transcript.trim()) {
          onTextChange(transcript, targetField);
        }
      };
      
      // 识别结束事件
      recognitionInstance.onend = () => {
        setIsListening(false);
        showSnackbar('语音输入已结束', 'success');
      };
      
      // 错误事件
      recognitionInstance.onerror = (event) => {
        setIsListening(false);
        let errorMessage = '语音输入出错';
        if (event.error === 'no-speech') {
          errorMessage = '未检测到语音';
        } else if (event.error === 'audio-capture') {
          errorMessage = '未找到麦克风';
        } else if (event.error === 'not-allowed') {
          errorMessage = '需要麦克风权限';
        }
        showSnackbar(errorMessage, 'error');
      };
      
      setRecognition(recognitionInstance);
      return recognitionInstance;
    } else {
      showSnackbar('您的浏览器不支持语音识别功能', 'error');
      return null;
    }
  };

  // 显示提示消息
  const showSnackbar = (message, severity) => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  // 处理麦克风按钮按下
  const handleMouseDown = () => {
    if (!isListening) {
      const currentRecognition = recognition || initRecognition();
      if (currentRecognition) {
        setIsListening(true);
        currentRecognition.start();
      }
    }
  };

  // 处理麦克风按钮松开
  const handleMouseUp = () => {
    if (isListening && recognition) {
      setIsListening(false);
      recognition.stop();
    }
  };

  // 处理鼠标离开按钮
  const handleMouseLeave = () => {
    handleMouseUp();
  };

  // 处理触摸屏按下
  const handleTouchStart = (e) => {
    e.preventDefault(); // 阻止默认触摸行为
    handleMouseDown();
  };

  // 处理触摸屏松开
  const handleTouchEnd = (e) => {
    e.preventDefault(); // 阻止默认触摸行为
    handleMouseUp();
  };

  // 关闭提示消息
  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <Tooltip title={isListening ? '松开停止录音' : '按住说话'} placement="top">
        <IconButton
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          sx={{
            backgroundColor: isListening ? '#ef4444' : 'rgba(59, 130, 246, 0.1)',
            color: isListening ? '#ffffff' : '#3b82f6',
            '&:hover': {
              backgroundColor: isListening ? '#dc2626' : 'rgba(59, 130, 246, 0.2)',
            },
            transition: 'all 0.2s ease',
            animation: isListening ? 'pulse 1.5s infinite' : 'none',
            '@keyframes pulse': {
              '0%': {
                boxShadow: '0 0 0 0 rgba(239, 68, 68, 0.7)',
              },
              '70%': {
                boxShadow: '0 0 0 10px rgba(239, 68, 68, 0)',
              },
              '100%': {
                boxShadow: '0 0 0 0 rgba(239, 68, 68, 0)',
              },
            },
          }}
          aria-label={isListening ? '停止录音' : '开始录音'}
        >
          {isListening ? <MicOff size={24} /> : <Mic size={24} />}
        </IconButton>
      </Tooltip>
      
      {/* 提示消息 */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          sx={{ width: '100%', borderRadius: '8px' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default VoiceInputButton;