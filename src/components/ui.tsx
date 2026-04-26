import { FaSpinner, FaArrowCircleUp, FaArrowCircleDown, FaInfoCircle, FaExclamationTriangle } from 'lucide-react';
import clsx from 'clsx';
import { mergeTailwind } from 'tailwind-merge';

const cn = (...inputs) => clsx(inputs, mergeTailwind(inputs));

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
  href?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading,
  disabled,
  onClick,
  children,
  className,
  href,
}) => {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (href) {
      event.preventDefault();
    }
    if (onClick) {
      onClick();
    }
  };

  return (
    <button
      className={cn(`btn`, `btn-${variant}`, `btn-${size}`, { 'loading': loading, 'disabled': disabled }, className)}
      onClick={handleClick}
      type={href ? 'button' : 'submit'}
    >
      {children}
    </button>
  );
};

interface CardProps {
  header?: React.ReactNode;
  body?: React.ReactNode;
  footer?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ header, body, footer }) => {
  return (
    <div className="card w-full max-w-md mx-auto bg-neutral shadow-md rounded-md">
      {header && (
        <div className="card-header bg-accent text-center p-4">
          {header}
        </div>
      )}
      {body && (
        <div className="card-body p-4">
          {body}
        </div>
      )}
      {footer && (
        <div className="card-footer bg-neutral p-4">
          {footer}
        </div>
      )}
    </div>
  );
};

const CardHeader = ({ children }: { children: React.ReactNode }) => (
  <div className="card-header bg-accent text-center p-4">{children}</div>
);

const CardTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="card-title text-lg font-bold text-neutral">{children}</h2>
);

const CardContent = ({ children }: { children: React.ReactNode }) => (
  <div className="card-body p-4">{children}</div>
);

const CardFooter = ({ children }: { children: React.ReactNode }) => (
  <div className="card-footer bg-neutral p-4">{children}</div>
);

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
}

const Badge: React.FC<BadgeProps> = ({ variant = 'default', children }) => {
  const badgeClass = `badge ${variant === 'default' ? '' : `bg-${variant}`}`;

  return (
    <span className={`badge ${variant === 'success' ? 'text-success' : variant === 'warning' ? 'text-warning' : variant === 'error' ? 'text-error' : variant === 'info' ? 'text-info' : ''}`}>{children}</span>
  );
};

interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  error?: boolean;
  type?: 'text' | 'password';
  icon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChange,
  error,
  type = 'text',
  icon,
}) => (
  <div className="input-group">
    {icon && <div className="input-group-addon">{icon}</div>}
    <input
      className="input input-bordered w-full max-w-md"
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      error={error}
    />
    {label && <label className="input-label">{label}</label>}
  </div>
);

interface SpinnerProps {}

const Spinner: React.FC<SpinnerProps> = () => (
  <FaSpinner className="spinner text-lg animate-spin" />
);

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

const Avatar: React.FC<AvatarProps> = ({ name, size = 'md', color }) => {
  const charCode = name.charCodeAt(0);
  const hexColor = color ? color : `var(--tw-prose-code-bg-color ${charCode.toString(16)}`;

  return (
    <div
      className={`avatar ${size}`}
      style={{
        background: hexColor,
      }}
    >
      {name[0].toUpperCase()}
    </div>
  );
};

interface ModalProps {
  open: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ open, onClose, title, children }) => {
  return (
    <div
      className={`modal fixed inset-0 flex items-center justify-center px-4 py-6`}
      style={{
        visibility: open ? 'visible' : 'hidden',
        opacity: open ? 1 : 0,
        transition: 'all 0.2s ease',
      }}
    >
      {title && (
        <h2 className={`modal-title text-2xl font-bold text-neutral`}>{title}</h2>
      )}
      {children && (
        <div className="modal-content w-full max-w-md bg-white rounded-lg border border-gray-300 shadow-md p-4">
          {children}
        </div>
      )}
      {onClose && (
        <button
          className={`icon-btn text-lg text-gray-500 hover:text-gray-600 transition duration-300 ease-in-out`}
          onClick={onClose}
        >
          <FaXMark />
        </button>
      )}
    </div>
  );
};

interface StatCardProps {
  title?: string;
  value: string;
  change: string;
  changeType: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, changeType, icon }) => {
  const classNames = {
    up: 'text-green-400',
    down: 'text-red-400',
    neutral: 'text-neutral',
  };

  return (
    <div className="stat">
      {title && (
        <div className={`stat-title ${classNames[changeType]}`}>{title}</div>
      )}
      {icon && (
        <div className={`icon ${classNames[changeType]}`}>{icon}</div>
      )}
      <div className="stat-value">{value}</div>
      <div className={`stat-count ${classNames[changeType]}`}>
        <FaArrowCircleUp className="mr-1" />
        {change}
      </div>
    </div>
  );
};