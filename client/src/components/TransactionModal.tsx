import React, { useState } from 'react';
import { TransactionState } from '../types/voting';
import { formatAddress } from '../utils/web3Helper';
import {
  CheckCircle2,
  AlertOctagon,
  Clock,
  Send,
  Copy,
  Check,
  X,
  Blocks,
  Hash,
  User,
} from 'lucide-react';

interface TransactionModalProps {
  txState: TransactionState;
  onClose: () => void;
}

export const TransactionModal: React.FC<TransactionModalProps> = ({ txState, onClose }) => {
  const [copiedHash, setCopiedHash] = useState(false);

  if (txState.status === 'idle') return null;

  const copyTxHash = () => {
    if (txState.hash) {
      navigator.clipboard.writeText(txState.hash);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel">
        <div className="modal-header">
          <h3 className="modal-title">Blockchain Transaction Status</h3>
          <button className="btn-icon" onClick={onClose} title="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Stage 1: Waiting for Signature */}
          {txState.status === 'waiting_signature' && (
            <div className="tx-status-stage">
              <div className="stage-icon-spinner">
                <Clock size={36} className="text-warning pulse-icon" />
              </div>
              <h4>Awaiting Signature in Wallet</h4>
              <p className="text-muted text-sm mt-1">
                Please review and approve the voting transaction in MetaMask / wallet popup.
              </p>
              <div className="tx-detail-box mt-3">
                <div className="detail-line">
                  <span className="text-muted">Target Candidate:</span>
                  <span className="font-semibold">{txState.candidateName}</span>
                </div>
              </div>
            </div>
          )}

          {/* Stage 2: Submitted to Network */}
          {txState.status === 'submitted' && (
            <div className="tx-status-stage">
              <div className="stage-icon-spinner">
                <Send size={36} className="text-primary pulse-icon" />
              </div>
              <h4>Transaction Broadcasted to Ganache</h4>
              <p className="text-muted text-sm mt-1">
                Mining transaction into block on local Ethereum network...
              </p>
              {txState.hash && (
                <div className="tx-detail-box mt-3">
                  <div className="detail-line">
                    <span className="text-muted">Tx Hash:</span>
                    <span className="font-mono text-xs">{formatAddress(txState.hash)}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Stage 3: Confirmed & Success */}
          {txState.status === 'confirmed' && (
            <div className="tx-status-stage">
              <div className="stage-icon-badge success">
                <CheckCircle2 size={42} className="text-emerald" />
              </div>
              <h4 className="text-emerald font-bold">Vote Successfully Cast on Blockchain!</h4>
              <p className="text-muted text-sm mt-1">
                Your vote has been mined into a block and immutably recorded in the Solidity smart contract.
              </p>

              <div className="tx-receipt-card mt-3">
                {/* Transaction Hash */}
                <div className="receipt-row">
                  <div className="flex-center gap-1 text-muted text-xs">
                    <Hash size={13} />
                    <span>Transaction Hash</span>
                  </div>
                  <div className="flex-center gap-1 font-mono text-xs text-primary font-semibold">
                    <span>{formatAddress(txState.hash)}</span>
                    <button className="btn-copy-sm" onClick={copyTxHash} title="Copy Full Hash">
                      {copiedHash ? <Check size={12} className="text-emerald" /> : <Copy size={12} />}
                    </button>
                  </div>
                </div>

                {/* Block Number */}
                <div className="receipt-row">
                  <div className="flex-center gap-1 text-muted text-xs">
                    <Blocks size={13} />
                    <span>Mined in Block</span>
                  </div>
                  <span className="font-mono text-xs font-semibold">
                    #{txState.blockNumber ?? 'Latest'}
                  </span>
                </div>

                {/* Voter Address */}
                <div className="receipt-row">
                  <div className="flex-center gap-1 text-muted text-xs">
                    <User size={13} />
                    <span>Voter Account</span>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {formatAddress(txState.voterAddress)}
                  </span>
                </div>

                {/* Candidate Selected */}
                <div className="receipt-row">
                  <div className="flex-center gap-1 text-muted text-xs">
                    <CheckCircle2 size={13} />
                    <span>Candidate Voted</span>
                  </div>
                  <span className="font-semibold text-xs text-emerald">
                    {txState.candidateName}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Stage 4: Failed / Reverted */}
          {txState.status === 'failed' && (
            <div className="tx-status-stage">
              <div className="stage-icon-badge error">
                <AlertOctagon size={42} className="text-danger" />
              </div>
              <h4 className="text-danger font-bold">Transaction Failed or Reverted</h4>
              <div className="alert-box alert-danger mt-3 text-left">
                <p className="text-xs font-mono break-all">{txState.errorMessage}</p>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary w-full" onClick={onClose}>
            {txState.status === 'confirmed' ? 'Done & View Results' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
