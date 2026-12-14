import { ReactNode, useEffect, useRef } from 'react';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import type { WithTimingConfig } from 'react-native-reanimated';
import { useReduceMotion } from '@/hooks/use-reduce-motion';
import * as tokens from '@/theme/tokens';

type AppBottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
};

export function AppBottomSheet({
  visible,
  onClose,
  children,
}: AppBottomSheetProps) {
  const sheetRef = useRef<BottomSheetModal>(null);
  const presented = useRef(false);
  const reduceMotion = useReduceMotion();
  const animationConfigs: WithTimingConfig = {
    duration: reduceMotion ? 0 : tokens.motion.snapMs,
  };

  useEffect(() => {
    if (visible) {
      sheetRef.current?.present();
      presented.current = true;
      return;
    }

    if (presented.current) {
      sheetRef.current?.dismiss();
      presented.current = false;
    }
  }, [visible]);

  const handleDismiss = () => {
    presented.current = false;
    onClose();
  };

  return (
    <BottomSheetModal
      ref={sheetRef}
      snapPoints={['92%']}
      enablePanDownToClose
      enableDynamicSizing={false}
      animationConfigs={animationConfigs}
      onDismiss={handleDismiss}
      backdropComponent={SheetBackdrop}
      backgroundStyle={{
        backgroundColor: tokens.colors.surface,
        borderTopLeftRadius: tokens.radius.sheet,
        borderTopRightRadius: tokens.radius.sheet,
      }}
      handleIndicatorStyle={{ backgroundColor: tokens.colors.borderLight }}
    >
      {children}
    </BottomSheetModal>
  );
}

function SheetBackdrop(props: BottomSheetBackdropProps) {
  return (
    <BottomSheetBackdrop
      {...props}
      appearsOnIndex={0}
      disappearsOnIndex={-1}
      pressBehavior="close"
    />
  );
}
