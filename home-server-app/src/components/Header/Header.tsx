import { Link } from '@tanstack/react-router';
import type { HeaderProps } from './Header.interface';
import SmallButton from '../../UI/SmallButton/SmallButton';
import { useAuth } from '../../contexts/AuthContext/useAuth';

function Header({ links }: HeaderProps) {
  const { logout } = useAuth();

  return (
    <div className="flex justify-end items-center gap-8 w-full h-30 mb-40 pr-5">
      {links ? (
        links.map((link) => (
          <Link key={link.id} to={link.linkTo}>
            <SmallButton
              buttonText={link.linkPageTitle}
              buttonType="button"
              disabled={link.disabled}
              onClick={link.linkPageTitle === 'Logout' ? logout : link.onClick}
            />
          </Link>
        ))
      ) : (
        <div></div>
      )}
    </div>
  );
}

export default Header;
