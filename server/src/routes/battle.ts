import { Router } from 'express';

const router = Router();

router.post('/battle', async (req, res) => {
  res.json({ message: 'Battle mode coming soon!' });
});

export default router;
