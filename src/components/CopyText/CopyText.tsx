import { useEffect, useState, type CSSProperties } from 'react';
import InputBase from '@mui/material/InputBase';
import { styled } from 'styled-components';
import Button from '../Button/Button';

const CopyTextWrapper = styled.div`
  background-color: white;
  box-sizing: content-box;
  width: auto;
  height: 36px;
  padding: 5px;
  text-align: center;
  border-radius: 24px;
  margin: auto;
`;

const TextInput = styled(InputBase)`
  float: left;
  box-sizing: content-box;
  margin: 8px 0px 0px 10px;
  width: 116px; /* This is set so low because of the Dashboard Perk Preview Drawer. TODO: Revisit */
  input {
    margin: 0px !important;
    padding: 0px !important;
    height: 1rem !important;
    text-align: left !important;
    border: none !important;
    min-height: 0px !important;
  }
`;

const buttonStyle: CSSProperties = {
  float: 'right'
};

interface CopyTextProps {
  /** Text To Be Copied */
  textToCopy?: string;
}

function CopyText({ textToCopy = '' }: CopyTextProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(textToCopy);
    setCopied(true);
  };

  return (
    <CopyTextWrapper>
      <TextInput
        value={textToCopy}
        readOnly
        inputProps={{
          title: 'Text To Copy',
          name: 'Text To Copy',
          className: 'react-css'
        }}
      />
      {/* Browsers only have a clipboard on https and localhost */}
      {navigator.clipboard && (
        <Button
          variant="contained"
          color="lightGrey"
          size="medium"
          onClick={copyToClipboard}
          style={buttonStyle}
        >
          {copied ? 'Copied!' : 'Copy Text'}
        </Button>
      )}
    </CopyTextWrapper>
  );
}

export default CopyText;
