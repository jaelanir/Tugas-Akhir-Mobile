import { FC } from 'react';
import { StyleSheet, Text } from 'react-native';
import BounceButton from '../../src/components/BounceButton';
import { useThemeColor } from '../../constants/color';

interface Props {
  name: string;
  isSelected: boolean;
  onPress: () => void;
}

const TagItem: FC<Props> = ({ name, isSelected, onPress }) => {
  const primary = useThemeColor('primary');
  const textPrimary = useThemeColor('textPrimary');
  const border = useThemeColor('border');
  const card = useThemeColor('card');

  return (
    <BounceButton
      onPress={onPress}
      style={StyleSheet.flatten([
        styles.tag, 
        { borderColor: isSelected ? primary : border, backgroundColor: isSelected ? primary : card }
      ])}
    >
      <Text
        style={StyleSheet.flatten([
          styles.tagText, 
          { color: isSelected ? '#FFFFFF' : textPrimary }
        ])}
      >
        {name}
      </Text>
    </BounceButton>
  );
};

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
  },
});

export default TagItem;