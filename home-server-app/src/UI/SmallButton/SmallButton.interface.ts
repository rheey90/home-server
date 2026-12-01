export interface SmallButtonProps {
  buttonText: string;
  buttonType: 'submit' | 'reset' | 'button';
  disabled: boolean;
  onClick?: () => void;
}
