export interface LargeButtonProps {
  buttonText: string;
  buttonType: 'submit' | 'reset' | 'button';
  disabled: boolean;
  onClick?: () => void;
}
