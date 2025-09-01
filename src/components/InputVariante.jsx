import { TextField } from '@mui/material';
import { styled } from '@mui/system';

export const InputVariante = styled(TextField) ((cores) => ({

  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: cores.theme.palette.corPrimaria, 
    borderRadius: '0',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: cores.theme.palette.corPrimaria,
    borderRadius: '0',
  },
  '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: cores.theme.palette.corPrimaria,
    borderRadius: '0',
  },

  '& .MuiInputBase-input': {
    backgroundColor: cores.theme.palette.corTextoLateral,
    borderRadius: '0',
  },

  width: '100%', 
}));