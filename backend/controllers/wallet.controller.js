import { studentWallet } from "../repositories/wallet.repository.js";
import { problem } from "../middlewares/errorMiddleware.js";
export async function getWallet(req, res) {
  const wallet = await studentWallet(req.user._id);
  if (!wallet) throw problem(404, "Wallet unavailable.");
  res.json({ wallet: { ...wallet, balance: wallet.balance / 100 } });
}
