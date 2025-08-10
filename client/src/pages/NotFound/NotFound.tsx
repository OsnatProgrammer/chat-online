import * as S from './NotFound.style';

const NotFound = () => {
  return (
    <S.Container>
      <S.Title>העמוד שחיפשת לא קיים.</S.Title>
      <S.StyledLink to="/home">חזור לדף הבית</S.StyledLink>
    </S.Container>
  );
};

export default NotFound;