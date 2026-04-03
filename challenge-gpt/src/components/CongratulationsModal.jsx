import CelebrationRoundedIcon from '@mui/icons-material/CelebrationRounded'
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Stack,
  Typography,
} from '@mui/material'

export function CongratulationsModal({ open, newRecord, previousRecord, onClose }) {
  const improvement = Math.max(newRecord - previousRecord, 0)

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          p: 1,
          borderRadius: 4,
          backgroundImage: 'none',
        },
      }}
    >
      <DialogContent>
        <Stack spacing={2.5} alignItems="center" textAlign="center">
          <Box
            sx={{
              width: 84,
              height: 84,
              display: 'grid',
              placeItems: 'center',
              borderRadius: '50%',
              bgcolor: 'secondary.light',
              color: 'secondary.dark',
            }}
          >
            <CelebrationRoundedIcon sx={{ fontSize: 42 }} />
          </Box>

          <div>
            <Typography variant="h3" sx={{ mb: 0.5 }}>
              ¡Felicitaciones!
            </Typography>
            <Typography color="text.secondary">
              Superaste tu mejor marca y el nuevo récord ya quedó guardado.
            </Typography>
          </div>

          <Box
            sx={{
              width: '100%',
              p: 2.5,
              borderRadius: 3,
              bgcolor: 'rgba(15, 118, 110, 0.08)',
              border: '1px solid rgba(15, 118, 110, 0.16)',
            }}
          >
            <Stack spacing={1.25} alignItems="center">
              <EmojiEventsRoundedIcon sx={{ color: 'primary.main', fontSize: 32 }} />
              <Typography variant="overline" color="text.secondary" letterSpacing="0.24em">
                Nuevo récord
              </Typography>
              <Typography variant="h2">{newRecord}</Typography>
              <Typography color="text.secondary">
                {improvement > 0
                  ? `Mejoraste ${improvement} clicks respecto a tu récord anterior.`
                  : 'Primera marca guardada.'}
              </Typography>
            </Stack>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
        <Button fullWidth variant="contained" onClick={onClose}>
          Volver a jugar
        </Button>
      </DialogActions>
    </Dialog>
  )
}