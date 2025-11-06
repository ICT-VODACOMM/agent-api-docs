import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: '🔌 REST API',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        HTTP 기반의 표준 REST API로 간편하게 V+AD Agent를 제어할 수 있습니다.
        웹 기반 애플리케이션과의 통합이 용이합니다.
      </>
    ),
  },
  {
    title: '🚀 Named Pipe',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        고성능 IPC(Inter-Process Communication)를 통한 빠른 통신을 지원합니다.
        낮은 지연시간과 높은 처리량이 필요한 경우에 적합합니다.
      </>
    ),
  },
  {
    title: '📚 상세한 문서',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        API 레퍼런스, 사용 예제, 코드 샘플 등 개발에 필요한 모든 정보를 제공합니다.
        빠르게 시작하고 쉽게 통합할 수 있습니다.
      </>
    ),
  },
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
