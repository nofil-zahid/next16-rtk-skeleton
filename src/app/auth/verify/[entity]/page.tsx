import { VerifyAuthRoute, verifyAuthRouteSchema } from '@/schema/dynamic-route';
import { withParamValidation } from '@/components/hoc/with-route-validation';
import { DynamicRoute } from '@/types/component';

function VerifyPage({ validatedParam }: DynamicRoute<VerifyAuthRoute>) {
  return (
    <div>
      <h1>Verify: {validatedParam}</h1>
    </div>
  );
}

export default withParamValidation(VerifyPage, {
  schema: verifyAuthRouteSchema,
  paramKey: 'entity',
});
