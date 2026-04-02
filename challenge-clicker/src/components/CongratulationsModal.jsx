import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from '@mui/material'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import CelebrationIcon from '@mui/icons-material/Celebration'

export function CongratulationsModal({ open, newRecord, onClose }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: 4, textAlign: 'center', py: 2 } }}
    >
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, alignItems: 'center' }}>
          <CelebrationIcon color="warning" sx={{ fontSize: 36 }} />
          <Typography variant="h4" fontWeight="bold" color="primary">
            ¡Felicitaciones!
          </Typography>
          <CelebrationIcon color="warning" sx={{ fontSize: 36 }} />
        </Box>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <EmojiEventsIcon sx={{ fontSize: 80, color: 'warning.main' }} />
          <Typography variant="h6" color="text.secondary">
            ¡Rompiste tu récord!
          </Typography>
          <Box
            sx={{
              bgcolor: 'warning.light',
              border: '2px solid',
              borderColor: 'warning.main',
              borderRadius: 3,
              px: 4,
              py: 2,
            }}
          >
            <Typography variant="subtitle2" color="warning.dark" textTransform="uppercase">
              Nuevo récord
            </Typography>
            <Typography variant="h3" fontWeight="bold" color="warning.dark">
              {newRecord} clicks
            </Typography>
          </Box>
          <Typography variant="body1" color="text.secondary">
            ¡Sigue intentando para superarlo!
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
        <Button variant="contained" size="large" onClick={onClose} sx={{ borderRadius: 3, px: 5 }}>
          ¡Jugar de nuevo!
        </Button>
      </DialogActions>
    </Dialog>
  )
}
