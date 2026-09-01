import React from 'react';
import { X, HelpCircle } from 'lucide-react';

interface GanacheGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GanacheGuideModal: React.FC<GanacheGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content modal-lg glass-panel">
        <div className="modal-header">
          <div className="flex-center gap-2">
            <HelpCircle size={20} className="text-primary" />
            <h3 className="modal-title">College Practical Demonstration Guide</h3>
          </div>
          <button className="btn-icon" onClick={onClose} title="Close Guide">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body text-left guide-body">
          {/* Step 1: Start Ganache */}
          <div className="guide-step-card">
            <div className="guide-step-number">1</div>
            <div className="guide-step-text">
              <h4 className="guide-step-title">Start Local Blockchain (Ganache GUI)</h4>
              <p className="text-muted text-sm">
                Open Ganache Quickstart workspace. It runs by default on:
              </p>
              <div className="code-snippet font-mono">
                RPC SERVER: http://127.0.0.1:7545 | NETWORK ID: 5777 (or 1337)
              </div>
            </div>
          </div>

          {/* Step 2: Deploy Contract */}
          <div className="guide-step-card">
            <div className="guide-step-number">2</div>
            <div className="guide-step-text">
              <h4 className="guide-step-title">Compile & Deploy with Truffle</h4>
              <p className="text-muted text-sm">
                In project root terminal, run Truffle compilation and migration:
              </p>
              <div className="code-snippet font-mono">
                npm run compile<br/>
                npm run migrate
              </div>
              <p className="text-xs text-muted mt-1">
                This compiles <code>contracts/Voting.sol</code> and publishes the contract address to <code>client/src/contracts/Voting.json</code>.
              </p>
            </div>
          </div>

          {/* Step 3: Configure MetaMask */}
          <div className="guide-step-card">
            <div className="guide-step-number">3</div>
            <div className="guide-step-text">
              <h4 className="guide-step-title">Connect MetaMask to Ganache</h4>
              <p className="text-muted text-sm">
                In MetaMask extension, click <strong>Add Network &rarr; Add a network manually</strong>:
              </p>
              <ul className="guide-list text-xs font-mono">
                <li>• Network Name: <code>Ganache Local</code></li>
                <li>• New RPC URL: <code>http://127.0.0.1:7545</code></li>
                <li>• Chain ID: <code>1337</code> (or <code>5777</code>)</li>
                <li>• Currency Symbol: <code>ETH</code></li>
              </ul>
            </div>
          </div>

          {/* Step 4: Import Ganache Account */}
          <div className="guide-step-card">
            <div className="guide-step-number">4</div>
            <div className="guide-step-text">
              <h4 className="guide-step-title">Import Test Account Private Key</h4>
              <p className="text-muted text-sm">
                Click the key icon 🔑 next to any account in Ganache GUI, copy its Private Key, and in MetaMask click <strong>Account Selector &rarr; Add account or hardware wallet &rarr; Import Account</strong>.
              </p>
            </div>
          </div>

          {/* Step 5: Test Voting & Double Vote Rejection */}
          <div className="guide-step-card">
            <div className="guide-step-number">5</div>
            <div className="guide-step-text">
              <h4 className="guide-step-title">Demonstrate BCT Concepts in Practical</h4>
              <ul className="guide-list text-xs text-muted">
                <li><strong>1. Cast Vote:</strong> Vote for Candidate #1. MetaMask requests gas signature, creates a transaction, and increases the vote tally on-chain.</li>
                <li><strong>2. One-Address-One-Vote Rule:</strong> Try voting again with the same account. The UI and smart contract will prevent double-voting.</li>
                <li><strong>3. Switch Account:</strong> In MetaMask, switch to another imported Ganache account to cast a second vote for another candidate and watch live winner calculation!</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary w-full" onClick={onClose}>
            Got it, Let's Vote!
          </button>
        </div>
      </div>
    </div>
  );
};
