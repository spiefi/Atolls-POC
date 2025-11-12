import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Dialog } from '../src/components/Dialog';
import { Button } from '../src/components/Button';

export default function App() {
  const [visible, setVisible] = useState(true);
  const [size, setSize] = useState<'Large' | 'Medium' | 'Small'>('Large');
  const [padding, setPadding] = useState(true);
  const [showClose, setShowClose] = useState(true);
  const [showHeader, setShowHeader] = useState(true);
  const [showFooter, setShowFooter] = useState(true);
  const [title, setTitle] = useState('Dialog Title');

  useEffect(() => {
    // Set up control listeners
    const visibleInput = document.getElementById('visible') as HTMLInputElement;
    const sizeSelect = document.getElementById('size') as HTMLSelectElement;
    const paddingInput = document.getElementById('padding') as HTMLInputElement;
    const showCloseInput = document.getElementById('showClose') as HTMLInputElement;
    const showHeaderInput = document.getElementById('showHeader') as HTMLInputElement;
    const showFooterInput = document.getElementById('showFooter') as HTMLInputElement;
    const titleInput = document.getElementById('title') as HTMLInputElement;

    const visibleLabel = document.getElementById('visible-label');
    const paddingLabel = document.getElementById('padding-label');
    const showCloseLabel = document.getElementById('showClose-label');
    const showHeaderLabel = document.getElementById('showHeader-label');
    const showFooterLabel = document.getElementById('showFooter-label');
    const propsDisplay = document.getElementById('props-display');

    const updateProps = () => {
      const newVisible = visibleInput.checked;
      const newSize = sizeSelect.value as 'Large' | 'Medium' | 'Small';
      const newPadding = paddingInput.checked;
      const newShowClose = showCloseInput.checked;
      const newShowHeader = showHeaderInput.checked;
      const newShowFooter = showFooterInput.checked;
      const newTitle = titleInput.value;

      setVisible(newVisible);
      setSize(newSize);
      setPadding(newPadding);
      setShowClose(newShowClose);
      setShowHeader(newShowHeader);
      setShowFooter(newShowFooter);
      setTitle(newTitle);

      // Update labels
      if (visibleLabel) visibleLabel.textContent = String(newVisible);
      if (paddingLabel) paddingLabel.textContent = String(newPadding);
      if (showCloseLabel) showCloseLabel.textContent = String(newShowClose);
      if (showHeaderLabel) showHeaderLabel.textContent = String(newShowHeader);
      if (showFooterLabel) showFooterLabel.textContent = String(newShowFooter);

      // Update props display
      if (propsDisplay) {
        propsDisplay.textContent = JSON.stringify({
          visible: newVisible,
          size: newSize,
          padding: newPadding,
          showClose: newShowClose,
          showHeader: newShowHeader,
          showFooter: newShowFooter,
          title: newTitle,
        }, null, 2);
      }
    };

    visibleInput?.addEventListener('change', updateProps);
    sizeSelect?.addEventListener('change', updateProps);
    paddingInput?.addEventListener('change', updateProps);
    showCloseInput?.addEventListener('change', updateProps);
    showHeaderInput?.addEventListener('change', updateProps);
    showFooterInput?.addEventListener('change', updateProps);
    titleInput?.addEventListener('input', updateProps);

    // Initial update
    updateProps();

    return () => {
      visibleInput?.removeEventListener('change', updateProps);
      sizeSelect?.removeEventListener('change', updateProps);
      paddingInput?.removeEventListener('change', updateProps);
      showCloseInput?.removeEventListener('change', updateProps);
      showHeaderInput?.removeEventListener('change', updateProps);
      showFooterInput?.removeEventListener('change', updateProps);
      titleInput?.removeEventListener('input', updateProps);
    };
  }, []);

  return (
    <Dialog
      visible={visible}
      size={size}
      padding={padding}
      showClose={showClose}
      showHeader={showHeader}
      showFooter={showFooter}
      title={title}
      onClose={() => alert('Close button clicked!')}
      footer={
        <>
          <Button
            label="Cancel"
            emphasis="Medium"
            size="Medium"
            showStart={false}
            showEnd={false}
            onPress={() => alert('Cancel clicked!')}
          />
          <Button
            label="Submit"
            emphasis="High"
            size="Medium"
            showStart={false}
            showEnd={false}
            onPress={() => alert('Submit clicked!')}
          />
        </>
      }
    >
      <View style={styles.placeholderContent}>
        <Text style={styles.placeholderText}>Placeholder</Text>
      </View>
    </Dialog>
  );
}

const styles = StyleSheet.create({
  placeholderContent: {
    padding: 112,
    backgroundColor: '#ffefef',
    borderWidth: 1,
    borderColor: '#b52222',
    borderStyle: 'dashed',
    borderRadius: 2,
  },
  placeholderText: {
    textAlign: 'center',
    color: '#c71111',
    fontSize: 22,
    fontWeight: 'bold',
  },
});

