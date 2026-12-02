import brasao from '../assets/uninassau-brasao.png';
import completa from '../assets/uninassau.png';

/**
 * Logo da UNINASSAU. A versão completa (com o nome em preto) é só para fundos
 * claros; em fundos escuros use somenteBrasao.
 */
export default function LogoUninassau({ somenteBrasao = false, className = '' }) {
  return (
    <img
      src={somenteBrasao ? brasao : completa}
      alt="UNINASSAU"
      width={somenteBrasao ? 176 : 435}
      height={somenteBrasao ? 236 : 308}
      className={`${somenteBrasao ? 'logo-brasao' : 'logo-uninassau'} ${className}`.trim()}
    />
  );
}
