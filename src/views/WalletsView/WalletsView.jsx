import React, { useState } from 'react';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import './WalletsView.scss';

const WALLET_META = {
  'w-1': { code: 'BTC', icon: '₿', color: '#f7931a' },
  'w-2': { code: 'ETH', icon: 'Ξ', color: '#627eea' },
  'w-3': { code: 'USDT', icon: '₮', color: '#10b981' },
};

const WalletsView = () => {
  const { wallets, addTransaction } = useAppData();
  const { addToast } = useToast();
  const [amountInput, setAmountInput] = useState('');
  const [addressInput, setAddressInput] = useState('');

  const [modalActive, setModalActive] = useState({
    isOpen: false,
    type: '',
    walletId: '',
    walletName: '',
    walletCode: '',
  });

  const openModal = (type, wallet) => {
    const meta = WALLET_META[wallet.id] || {};
    setAmountInput('');
    setAddressInput('');
    setModalActive({
      isOpen: true,
      type,
      walletId: wallet.id,
      walletName: wallet.name,
      walletCode: meta.code || wallet.asset,
    });
  };

  const closeModal = () => {
    setModalActive(prev => ({ ...prev, isOpen: false }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (modalActive.type === 'Send') {
      addTransaction({
        id: `TX-${Date.now()}`,
        type: 'Withdrawal',
        asset: modalActive.walletCode,
        amount: amountInput || '0.00',
        fiat: '$0.00',
        status: 'Pending',
        date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      });
    }

    addToast(`${modalActive.type} request submitted for ${modalActive.walletName}`, 'success');
    closeModal();
  };

  return (
    <div className="wallets-view">
      <div className="wallets-view__header">
        <h1 className="wallets-view__title">Your Wallets</h1>
        <p className="wallets-view__subtitle">Manage your crypto assets and traditional balances seamlessly.</p>
      </div>

      <div className="wallets-grid">
        {wallets.map(wallet => {
          const meta = WALLET_META[wallet.id] || { code: wallet.asset, icon: wallet.icon || '?', color: '#6366f1' };
          const fiatValue = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(wallet.balance * wallet.rate);
          return (
            <div key={wallet.id} className="wallet-card">
              <div className="wallet-card__header">
                <div
                  className="wallet-card__icon"
                  style={{ backgroundColor: `${meta.color}15`, color: meta.color }}
                >
                  {meta.icon}
                </div>
                <div className="wallet-card__info">
                  <h3>{wallet.name}</h3>
                  <span>{meta.code}</span>
                </div>
              </div>
              <div className="wallet-card__balance">
                <h2>{wallet.balance} {meta.code}</h2>
                <p>≈ {fiatValue}</p>
              </div>
              <div className="wallet-card__actions">
                <Button variant="secondary" size="sm" onClick={() => openModal('Send', wallet)}>Send</Button>
                <Button variant="primary" size="sm" onClick={() => openModal('Receive', wallet)}>Receive</Button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={modalActive.isOpen}
        onClose={closeModal}
        title={`${modalActive.type} ${modalActive.walletCode}`}
      >
        <form onSubmit={handleFormSubmit} className="wallet-modal-form">
          {modalActive.type === 'Send' ? (
            <>
              <div className="modal-form-group">
                <label className="modal-label">Recipient Address / IBAN</label>
                <input
                  className="modal-input"
                  type="text"
                  required
                  placeholder={`Enter ${modalActive.walletCode} address`}
                  value={addressInput}
                  onChange={(e) => setAddressInput(e.target.value)}
                />
              </div>
              <div className="modal-form-group">
                <label className="modal-label">Amount</label>
                <input
                  className="modal-input"
                  type="number"
                  required
                  placeholder="0.00"
                  min="0"
                  step="any"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                />
              </div>
            </>
          ) : (
            <div className="receive-panel">
              <div className="receive-panel__qr-stub">📱</div>
              <p className="receive-panel__hint">
                Scan this QR code or use the address below to deposit funds into your {modalActive.walletName}.
              </p>
              <code className="receive-panel__address">
                0x71C7656EC7ab88b098defB751B7401B5f6d14503
              </code>
            </div>
          )}

          <div className="modal-actions">
            <Button variant="secondary" size="md" type="button" onClick={closeModal}>Cancel</Button>
            {modalActive.type === 'Send' && (
              <Button variant="primary" size="md" type="submit">Confirm Transaction</Button>
            )}
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default WalletsView;
